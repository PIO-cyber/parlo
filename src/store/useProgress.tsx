import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { COURSES } from '../data/course'
import { ALL_PIECES, outfitOfPiece } from '../data/outfits'
import type { CourseId, LessonReward, LevelId, Progress } from '../types'

const STORAGE_KEY = 'parlo-progress-v1'
export const MAX_HEARTS = 5
export const HEART_REGEN_MS = 10 * 60 * 1000
export const REPAIR_TARGET = 3
export const REFILL_COST = 50
/** Metas diarias: minutos aproximados → XP */
export const GOALS = [
  { minutes: 5, xp: 10, label: 'Relajada' },
  { minutes: 10, xp: 20, label: 'Normal' },
  { minutes: 15, xp: 30, label: 'Intensa' },
]
export const REVIEW_XP = 5
const MAX_MISTAKES = 30

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const daysBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86_400_000)

const initialProgress = (): Progress => ({
  course: 'de',
  xp: 0,
  gems: 100,
  hearts: MAX_HEARTS,
  heartsUpdatedAt: Date.now(),
  streak: 0,
  lastActiveDay: null,
  lostStreak: 0,
  repair: { active: false, progress: 0 },
  completed: {},
  pieces: [],
  equippedOutfit: null,
  onboarded: false,
  dailyGoal: 20,
  today: { day: dayKey(), xp: 0 },
  reminder: null,
  reminderSentDay: null,
  mistakes: [],
})

/** XP ganada hoy (0 si el registro es de otro día). */
export const xpToday = (p: Progress) => (p.today.day === dayKey() ? p.today.xp : 0)

/** Suma XP al total y al contador del día. */
function gainXp(p: Progress, xp: number): Progress {
  return { ...p, xp: p.xp + xp, today: { day: dayKey(), xp: xpToday(p) + xp } }
}

/** Regenera corazones según el tiempo transcurrido. */
function regenHearts(p: Progress, now = Date.now()): Progress {
  if (p.hearts >= MAX_HEARTS) return p
  const gained = Math.floor((now - p.heartsUpdatedAt) / HEART_REGEN_MS)
  if (gained <= 0) return p
  const hearts = Math.min(MAX_HEARTS, p.hearts + gained)
  return { ...p, hearts, heartsUpdatedAt: hearts >= MAX_HEARTS ? now : p.heartsUpdatedAt + gained * HEART_REGEN_MS }
}

/** Si pasó más de un día sin practicar, la racha se pierde y se activa el evento de rescate. */
function checkStreak(p: Progress): Progress {
  if (!p.lastActiveDay || p.streak === 0) return p
  if (daysBetween(p.lastActiveDay, dayKey()) >= 2) {
    return { ...p, lostStreak: p.streak, streak: 0, repair: { active: true, progress: 0 } }
  }
  return p
}

const NULLABLE = new Set(['lastActiveDay', 'equippedOutfit', 'reminder', 'reminderSentDay'])
const isObj = (v: unknown) => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Descarta los campos guardados con un tipo inesperado (datos viejos o dañados). */
function sanitize(raw: unknown): Partial<Progress> {
  if (!isObj(raw)) return {}
  const def = initialProgress() as unknown as Record<string, unknown>
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!(k in def)) continue
    const d = def[k]
    const ok =
      (v === null && NULLABLE.has(k)) ||
      (Array.isArray(d) ? Array.isArray(v) && v.every((x) => typeof x === 'string')
        : isObj(d) ? isObj(v)
        : d === null ? typeof v === 'string'
        : typeof v === typeof d && (typeof v !== 'number' || Number.isFinite(v)))
    if (ok) out[k] = v
  }
  if (out.course !== undefined && !Object.keys(COURSES).includes(out.course as string)) delete out.course
  const r = out.repair as Progress['repair'] | undefined
  if (r && (typeof r.active !== 'boolean' || typeof r.progress !== 'number')) delete out.repair
  const t = out.today as Progress['today'] | undefined
  if (t && (typeof t.day !== 'string' || typeof t.xp !== 'number')) delete out.today
  if (typeof out.hearts === 'number') out.hearts = Math.max(0, Math.min(MAX_HEARTS, Math.floor(out.hearts)))
  return out as Partial<Progress>
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = sanitize(JSON.parse(raw))
      // Quien ya usaba Parlo antes de la bienvenida no tiene que pasar por ella
      const veteran = saved.onboarded === undefined && ((saved.xp ?? 0) > 0 || Object.keys(saved.completed ?? {}).length > 0)
      return checkStreak(regenHearts({ ...initialProgress(), ...saved, ...(veteran ? { onboarded: true } : {}) }))
    }
  } catch {
    /* datos corruptos: empezar de cero */
  }
  return initialProgress()
}

/** Marca como completadas las unidades anteriores a `level` en el curso actual. */
function completeLevelsBefore(p: Progress, level: LevelId): Progress {
  const order: LevelId[] = ['beginner', 'intermediate', 'advanced']
  const before = order.slice(0, order.indexOf(level))
  const completed = { ...p.completed }
  COURSES[p.course].units.filter((u) => before.includes(u.level)).forEach((u) => u.lessons.forEach((l) => (completed[l.id] = true)))
  return { ...p, completed }
}

interface ProgressApi {
  progress: Progress
  setCourse: (c: CourseId) => void
  loseHeart: () => void
  refillHearts: (paid: boolean) => boolean
  completeLesson: (lessonId: string, perfect: boolean) => LessonReward
  failLesson: () => void
  addXp: (xp: number) => void
  equipOutfit: (id: string | null) => void
  finishOnboarding: (opts: { course: CourseId; level: LevelId; dailyGoal: number }) => void
  setDailyGoal: (xp: number) => void
  setReminder: (time: string | null) => void
  markReminderSent: () => void
  recordMistake: (exerciseId: string) => void
  /** Termina un repaso: +1 vida, XP y quita de la lista los ejercicios ya repasados */
  completeReview: (exerciseIds: string[]) => void
  // Herramientas de prueba
  simulateStreakLoss: () => void
  grantPiece: () => string | null
  jumpToLevel: (level: LevelId) => void
  addGems: (n: number) => void
  reset: () => void
}

const Ctx = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load)
  const ref = useRef(progress)
  ref.current = progress

  const update = useCallback((fn: (p: Progress) => Progress) => {
    const next = fn(ref.current)
    ref.current = next
    setProgress(next)
    return next
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  // Regeneración de corazones mientras la app está abierta
  useEffect(() => {
    const id = window.setInterval(() => {
      const next = regenHearts(ref.current)
      if (next !== ref.current) update(() => next)
    }, 15_000)
    return () => window.clearInterval(id)
  }, [update])

  const nextPiece = (owned: string[]) => ALL_PIECES.find((p) => !owned.includes(p.id)) ?? null

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      setCourse: (course) => update((p) => ({ ...p, course })),
      loseHeart: () =>
        update((p) => ({
          ...p,
          hearts: Math.max(0, p.hearts - 1),
          heartsUpdatedAt: p.hearts >= MAX_HEARTS ? Date.now() : p.heartsUpdatedAt,
        })),
      refillHearts: (paid) => {
        if (paid && ref.current.gems < REFILL_COST) return false
        update((p) => ({
          ...p,
          hearts: MAX_HEARTS,
          heartsUpdatedAt: Date.now(),
          gems: paid ? p.gems - REFILL_COST : p.gems,
        }))
        return true
      },
      completeLesson: (lessonId, perfect) => {
        const p = ref.current
        const today = dayKey()
        const xp = 10 + (perfect ? 5 : 0)

        // Racha diaria
        let streak = p.streak
        let streakIncreased = false
        if (p.lastActiveDay !== today) {
          const gap = p.lastActiveDay ? daysBetween(p.lastActiveDay, today) : Infinity
          streak = gap === 1 && p.streak > 0 ? p.streak + 1 : 1
          streakIncreased = true
        } else if (streak === 0) {
          streak = 1
          streakIncreased = true
        }

        // Evento de rescate de racha
        let repair = p.repair
        let lostStreak = p.lostStreak
        let repairCompleted = false
        let restoredStreak = 0
        if (repair.active) {
          const progress = repair.progress + 1
          if (progress >= REPAIR_TARGET) {
            restoredStreak = lostStreak
            streak = lostStreak + streak
            lostStreak = 0
            repair = { active: false, progress: REPAIR_TARGET }
            repairCompleted = true
          } else {
            repair = { active: true, progress }
          }
        }

        // Pieza de traje de temporada
        const piece = nextPiece(p.pieces)
        const gems = piece ? 5 : 25

        update(() => ({
          ...gainXp(p, xp),
          gems: p.gems + gems,
          streak,
          lastActiveDay: today,
          lostStreak,
          repair,
          completed: { ...p.completed, [lessonId]: true },
          pieces: piece ? [...p.pieces, piece.id] : p.pieces,
        }))

        return {
          xp,
          gems,
          piece,
          outfit: piece ? outfitOfPiece(piece.id) : null,
          streak,
          streakIncreased,
          repairProgress: p.repair.active ? repair.progress : null,
          repairCompleted,
          restoredStreak,
        }
      },
      failLesson: () =>
        update((p) => (p.repair.active ? { ...p, repair: { active: true, progress: 0 } } : p)),
      addXp: (xp) => update((p) => gainXp(p, xp)),
      equipOutfit: (id) => update((p) => ({ ...p, equippedOutfit: id })),
      finishOnboarding: ({ course, level, dailyGoal }) =>
        update((p) => ({ ...completeLevelsBefore({ ...p, course }, level), onboarded: true, dailyGoal })),
      setDailyGoal: (dailyGoal) => update((p) => ({ ...p, dailyGoal })),
      setReminder: (reminder) => update((p) => ({ ...p, reminder, reminderSentDay: null })),
      markReminderSent: () => update((p) => ({ ...p, reminderSentDay: dayKey() })),
      recordMistake: (id) =>
        update((p) => ({ ...p, mistakes: [id, ...p.mistakes.filter((m) => m !== id)].slice(0, MAX_MISTAKES) })),
      completeReview: (ids) =>
        update((p) => ({
          ...gainXp(p, REVIEW_XP),
          hearts: Math.min(MAX_HEARTS, p.hearts + 1),
          heartsUpdatedAt: p.hearts + 1 >= MAX_HEARTS ? Date.now() : p.heartsUpdatedAt,
          mistakes: p.mistakes.filter((m) => !ids.includes(m)),
        })),
      simulateStreakLoss: () =>
        update((p) => ({
          ...p,
          lostStreak: p.streak > 0 ? p.streak : p.lostStreak || 7,
          streak: 0,
          repair: { active: true, progress: 0 },
        })),
      grantPiece: () => {
        const piece = nextPiece(ref.current.pieces)
        if (!piece) return null
        update((p) => ({ ...p, pieces: [...p.pieces, piece.id] }))
        return piece.name
      },
      jumpToLevel: (level) => update((p) => completeLevelsBefore(p, level)),
      addGems: (n) => update((p) => ({ ...p, gems: p.gems + n })),
      reset: () => update(() => initialProgress()),
    }),
    [progress, update],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useProgress() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress debe usarse dentro de <ProgressProvider>')
  return ctx
}

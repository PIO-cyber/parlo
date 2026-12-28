import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ACHIEVEMENTS, ALL_DONE_ID, challengesFor, isUnlocked, type Achievement } from '../data/achievements'
import { COURSES } from '../data/course'
import { addTile, EVERYTHING, migrateToTiles, nextTile, OUTFITS, type PuzzleTile } from '../data/outfits'
import type { CourseId, DailyStats, GameResult, GameReward, LessonReward, LevelId, Progress, Stats } from '../types'

/** XP por repetir una lección ya completada */
export const PRACTICE_XP = 5
const STORAGE_KEY = 'parlo-progress-v1'
/** Fuerza (la batería de energía): 0 a 20 sin plan. Se guarda en `hearts` para no romper el progreso guardado. */
export const MAX_HEARTS = 20
/** Sin plan se recupera 1 punto de fuerza cada 15 minutos (de 0 a 20 en 5 horas) */
export const HEART_REGEN_MS = 15 * 60 * 1000
/** Fuerza que da terminar un repaso de errores */
export const FUERZA_REVIEW = 5
/** Fuerza que da ver un anuncio de Kiko, y cuántos se pueden ver al día */
export const AD_FUERZA = 5
export const AD_DAILY = 3
/** Cada 5 aciertos seguidos en una lección se recarga entre 1 y 4 de fuerza */
export const COMBO_EVERY = 5
export const comboGain = () => 1 + Math.floor(Math.random() * 4)

export type PlanTier = 'plata' | 'oro' | 'diamante'
/** Planes de fuerza, se pagan con gemas y duran 7 días */
export const PLANS: Record<PlanTier, { name: string; cost: number; max: number; regenMs: number; wrongCost: number; unlimited: boolean; allOutfits: boolean }> = {
  plata: { name: 'Plata', cost: 300, max: 30, regenMs: 2 * 60 * 1000, wrongCost: 1, unlimited: false, allOutfits: false },
  oro: { name: 'Oro', cost: 600, max: 50, regenMs: 2 * 60 * 1000, wrongCost: 1, unlimited: false, allOutfits: false },
  diamante: { name: 'Diamante', cost: 1200, max: 20, regenMs: HEART_REGEN_MS, wrongCost: 0, unlimited: true, allOutfits: true },
}
export const PLAN_DAYS = 7
/** Oro y Diamante tienen un 10 % de descuento en la tienda y al recargar */
export const PLAN_DISCOUNT: Record<PlanTier, number> = { plata: 0, oro: 0.1, diamante: 0.1 }
// ── Plan pagado con dinero (Wompi) ──
// Vive solo en memoria y solo lo pone setServerPlan con lo que responde el servidor (tabla subscriptions).
// La copia que se guarda en el progreso (paidTier/paidUntil) es para mostrar: nunca da beneficios.
export type ServerPlan = { tier: PlanTier; until: number }
let serverPlan: ServerPlan | null = null
/** Solo para las pruebas y para useProgress: fija el plan pagado verificado por el servidor */
export function setVerifiedServerPlan(plan: ServerPlan | null) {
  serverPlan = plan && plan.tier in PLANS ? plan : null
}
export const verifiedServerPlan = (now = Date.now()) => (serverPlan && serverPlan.until > now ? serverPlan : null)
const PLAN_RANK: Record<string, number> = { '': 0, plata: 1, oro: 2, diamante: 3 }
/** Plan con gemas vigente (está en el progreso) */
const gemTierOf = (p: Progress, now = Date.now()): PlanTier | null => (p.planTier && p.planUntil > now ? (p.planTier as PlanTier) : null)
/** El mejor plan activo: el de gemas o el pagado verificado */
export function planTierOf(p: Progress, now = Date.now()): PlanTier | null {
  const gem = gemTierOf(p, now)
  const paid = verifiedServerPlan(now)?.tier ?? null
  if (!paid) return gem
  if (!gem) return paid
  return PLAN_RANK[paid] >= PLAN_RANK[gem] ? paid : gem
}
/** Plan activo (o null si no hay o ya caducó) */
export const planOf = (p: Progress, now = Date.now()) => {
  const t = planTierOf(p, now)
  return t ? PLANS[t] : null
}
// ── Cofres al terminar una lección nueva ──
export type ChestTier = 'comun' | 'poco' | 'raro' | 'epico' | 'legendario'
/** Probabilidad de cada cofre. Lo que no llega a 100 % (el 14 %) cae en el común. */
export const CHEST_ODDS: Record<ChestTier, number> = { legendario: 0.01, epico: 0.05, raro: 0.1, poco: 0.2, comun: 0.64 }
export const CHEST_INFO: Record<ChestTier, { name: string; gems: [number, number]; color: string; dark: string }> = {
  comun: { name: 'Común', gems: [10, 50], color: '#B7793C', dark: '#7A4A1E' },
  poco: { name: 'Poco común', gems: [40, 80], color: '#58CC02', dark: '#3C8A00' },
  raro: { name: 'Raro', gems: [100, 150], color: '#1CB0F6', dark: '#1679A8' },
  epico: { name: 'Épico', gems: [150, 200], color: '#CE82FF', dark: '#8E44C4' },
  legendario: { name: 'Legendario', gems: [500, 1000], color: '#FFC800', dark: '#C99A00' },
}
/** Lo que trae un cofre ya abierto */
export interface ChestResult {
  tier: ChestTier
  gems: number
  /** Fuerza que suma (5 en el poco común) */
  fuerza: number
  /** Recarga completa de fuerza (raro, 5 %) */
  fullFuerza: boolean
  /** Plan de regalo por 3 días (épico: Oro, legendario: Diamante; 5 %) */
  plan: PlanTier | null
  /** Pieza de rompecabezas del color del cofre, si falta alguna de ese color en el traje actual */
  tile?: PuzzleTile | null
}
export const CHEST_PLAN_DAYS = 3
/** Sale un cofre cada 2 lecciones nuevas */
export const CHEST_EVERY = 2
export const chestDue = (lessonsDone: number) => lessonsDone > 0 && lessonsDone % CHEST_EVERY === 0
/** Orden de las categorías, de la más baja a la más alta */
export const CHEST_TIERS: ChestTier[] = ['comun', 'poco', 'raro', 'epico', 'legendario']
const CHEST_ORDER: ChestTier[] = ['legendario', 'epico', 'raro', 'poco', 'comun']
/** Tira un cofre. `rnd` se puede cambiar en las pruebas. */
export function rollChest(rnd: () => number = Math.random): ChestResult {
  let r = rnd()
  let tier: ChestTier = 'comun'
  for (const t of CHEST_ORDER) {
    if (r < CHEST_ODDS[t]) {
      tier = t
      break
    }
    r -= CHEST_ODDS[t]
  }
  const [lo, hi] = CHEST_INFO[tier].gems
  const gems = lo + Math.floor(rnd() * (hi - lo + 1))
  const lucky = rnd() < 0.05
  return {
    tier,
    gems,
    fuerza: tier === 'poco' ? 5 : 0,
    fullFuerza: tier === 'raro' && lucky,
    plan: tier === 'epico' && lucky ? 'oro' : tier === 'legendario' && lucky ? 'diamante' : null,
  }
}
/** Aplica el premio de un cofre al progreso */
export function applyChest(p: Progress, c: ChestResult, now = Date.now()): Progress {
  let next: Progress = { ...p, gems: p.gems + c.gems }
  if (c.tile) next = { ...next, pieces: addTile(next.pieces, c.tile) }
  if (c.plan) {
    const current = gemTierOf(next, now) ?? ''
    const best = planTierOf(next, now) ?? ''
    const days = CHEST_PLAN_DAYS * 24 * 60 * 60 * 1000
    if (current === c.plan) next = { ...next, planUntil: next.planUntil + days }
    else if (PLAN_RANK[best] > PLAN_RANK[c.plan]) next = { ...next, gems: next.gems + 200 } // ya tiene uno mejor: 200 gemas en su lugar
    else {
      next = { ...next, planTier: c.plan, planUntil: Math.max(now + days, next.planUntil), heartsUpdatedAt: now }
      if (PLANS[c.plan].allOutfits) next = { ...next, pieces: [...new Set([...next.pieces, ...EVERYTHING])] }
    }
  }
  const max = maxFuerza(next)
  if (c.fullFuerza || c.plan) next = { ...next, hearts: max, heartsUpdatedAt: now }
  else if (c.fuerza) next = { ...next, hearts: Math.min(max, next.hearts + c.fuerza) }
  return next
}

/** Precio en gemas con el descuento del plan activo */
export const priceOf = (p: Progress, base: number) => {
  const tier = planTierOf(p)
  return tier ? Math.round(base * (1 - PLAN_DISCOUNT[tier])) : base
}
export const maxFuerza = (p: Progress) => planOf(p)?.max ?? MAX_HEARTS

/** Anuncios de Kiko que quedan hoy (0 con fuerza ilimitada: no le hacen falta) */
export const adsLeft = (p: Progress) =>
  planOf(p)?.unlimited ? 0 : Math.max(0, AD_DAILY - (p.adsWatched?.day === dayKey() ? p.adsWatched.n : 0))
const regenMsOf = (p: Progress) => planOf(p)?.regenMs ?? HEART_REGEN_MS
/** Fuerza que gasta un ejercicio: 1 por ejercicio; con Diamante nada */
export const fuerzaCost = (p: Progress, correct: boolean) => {
  const plan = planOf(p)
  if (plan?.unlimited) return 0
  return correct ? 1 : (plan?.wrongCost ?? 1)
}
export const REPAIR_TARGET = 3
export const REFILL_COST = 50
/** Metas diarias: minutos aproximados → XP */
export const GOALS = [
  { minutes: 5, xp: 10, label: 'Relajada' },
  { minutes: 10, xp: 20, label: 'Normal' },
  { minutes: 15, xp: 30, label: 'Intensa' },
]
export const REVIEW_XP = 5
export const FREEZE_COST = 200
export const MAX_FREEZES = 2
export const BOOST_COST = 100
export const BOOST_MS = 15 * 60 * 1000
export const PIECE_COST = 150
export const STORY_XP = 15
/** Gemas extra por completar los tres desafíos del día */
export const ALL_CHALLENGES_GEMS = 30
export const GAME_XP = 20
export const GAME_WIN_XP = 30
export const GAME_WIN_GEMS = 5
const MAX_MISTAKES = 30

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const daysBetween = (a: string, b: string) =>
  Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86_400_000)

const emptyStats = (): Stats => ({ lessons: 0, perfect: 0, reviews: 0, calls: 0, freezesUsed: 0, challenges: 0, games: 0, wins: 0 })
const emptyDaily = (day = dayKey()): DailyStats => ({ day, lessons: 0, perfect: 0, reviews: 0, calls: 0, games: 0, wins: 0, claimed: [] })

/** Contadores de hoy (se reinician al cambiar de día). */
export const dailyOf = (p: Progress): DailyStats => (p.daily.day === dayKey() ? p.daily : emptyDaily())

type Counter = 'lessons' | 'perfect' | 'reviews' | 'calls' | 'games' | 'wins'
/** Suma 1 a los contadores del día y totales indicados. */
function bump(p: Progress, ...keys: Counter[]): Progress {
  const daily = { ...dailyOf(p) }
  const stats = { ...p.stats }
  for (const k of keys) {
    daily[k]++
    stats[k]++
  }
  return { ...p, daily, stats }
}

export const initialProgress = (): Progress => ({
  course: 'de',
  xp: 0,
  gems: 100,
  hearts: MAX_HEARTS,
  fuerzaV: 2,
  planTier: '',
  planUntil: 0,
  paidTier: '',
  paidUntil: 0,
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
  freezes: 0,
  freezeNotice: 0,
  bestStreak: 0,
  stats: emptyStats(),
  daily: emptyDaily(),
  achievements: [],
  hintTipSeen: false,
  kiko: { level: 1, streak: 0 },
  chessWon: [],
})

/** XP ganada hoy (0 si el registro es de otro día). */
export const xpToday = (p: Progress) => (p.today.day === dayKey() ? p.today.xp : 0)

/** Suma XP al total y al contador del día. */
/** Cualquier práctica del día (lección, repaso, partida, videollamada) mantiene o sube la racha. */
export function touchStreak(p: Progress): { next: Progress; increased: boolean } {
  const today = dayKey()
  let streak = p.streak
  let increased = false
  if (p.lastActiveDay !== today) {
    const gap = p.lastActiveDay ? daysBetween(p.lastActiveDay, today) : Infinity
    streak = gap === 1 && p.streak > 0 ? p.streak + 1 : 1
    increased = true
  } else if (streak === 0) {
    streak = 1
    increased = true
  }
  return { next: { ...p, streak, lastActiveDay: today }, increased }
}

/** ¿Está activo el doble XP? */
export const boostActive = (p: Progress, now = Date.now()) => (p.boostUntil ?? 0) > now

/** Gemas del cofre del día (entre 10 y 40, fijas para cada día). */
export function chestGems(day: string): number {
  let h = 0
  for (const c of day) h = (h * 31 + c.charCodeAt(0)) % 1000
  return 10 + (h % 31)
}

/** Suma XP al registro diario (se guardan los últimos 60 días). */
function addHistory(h: Record<string, number> | undefined, day: string, xp: number): Record<string, number> {
  const next = { ...(h ?? {}), [day]: (h?.[day] ?? 0) + xp }
  const keys = Object.keys(next).sort()
  for (const k of keys.slice(0, Math.max(0, keys.length - 60))) delete next[k]
  return next
}

function gainXp(p: Progress, xp: number): Progress {
  if (boostActive(p)) xp *= 2
  const day = dayKey()
  return { ...p, xp: p.xp + xp, today: { day, xp: xpToday(p) + xp }, history: addHistory(p.history, day, xp) }
}

/** Regenera corazones según el tiempo transcurrido. */
function regenHearts(p: Progress, now = Date.now()): Progress {
  // Un plan caducado se quita y la fuerza vuelve al máximo normal
  if (p.planTier && p.planUntil <= now) p = { ...p, planTier: '', planUntil: 0 }
  if (p.hearts > maxFuerza(p)) p = { ...p, hearts: maxFuerza(p) }
  const max = maxFuerza(p)
  const ms = regenMsOf(p)
  if (planOf(p, now)?.unlimited) return p.hearts === max ? p : { ...p, hearts: max, heartsUpdatedAt: now }
  if (p.hearts >= max) return p
  const gained = Math.floor((now - p.heartsUpdatedAt) / ms)
  if (gained <= 0) return p
  const hearts = Math.min(max, p.hearts + gained)
  return { ...p, hearts, heartsUpdatedAt: hearts >= max ? now : p.heartsUpdatedAt + gained * ms }
}

/**
 * Si pasó más de un día sin practicar: si hay protectores suficientes, se gastan y la racha
 * sigue; si no, la racha se pierde y se activa el evento de rescate.
 */
export function checkStreak(p: Progress): Progress {
  if (!p.lastActiveDay || p.streak === 0) return p
  const missed = daysBetween(p.lastActiveDay, dayKey()) - 1
  if (missed < 1) return p
  if (p.freezes >= missed) {
    const y = new Date()
    y.setDate(y.getDate() - 1)
    return {
      ...p,
      freezes: p.freezes - missed,
      freezeNotice: p.freezeNotice + missed,
      lastActiveDay: dayKey(y),
      stats: { ...p.stats, freezesUsed: p.stats.freezesUsed + missed },
    }
  }
  return { ...p, lostStreak: p.streak, streak: 0, repair: { active: true, progress: 0 } }
}

/** Desbloquea los logros conseguidos (con sus gemas) y devuelve los nuevos. */
function unlockAchievements(p: Progress): [Progress, Achievement[]] {
  const fresh = ACHIEVEMENTS.filter((a) => !p.achievements.includes(a.id) && isUnlocked(a, p))
  if (!fresh.length) return [p, []]
  return [
    { ...p, achievements: [...p.achievements, ...fresh.map((a) => a.id)], gems: p.gems + fresh.reduce((n, a) => n + a.gems, 0) },
    fresh,
  ]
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
  const nums = (o: object) => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'number' && Number.isFinite(v)))
  if (out.stats) out.stats = { ...emptyStats(), ...nums(out.stats as object) }
  const dl = out.daily as DailyStats | undefined
  if (dl) {
    if (typeof dl.day !== 'string' || !Array.isArray(dl.claimed)) delete out.daily
    else out.daily = { ...emptyDaily(dl.day), ...nums(dl), claimed: dl.claimed.filter((c) => typeof c === 'string') }
  }
  const kk = out.kiko as Progress['kiko'] | undefined
  if (kk && !(typeof kk.level === 'number' && typeof kk.streak === 'number' && kk.level >= 1 && kk.level <= 5)) delete out.kiko
  if (isObj(out.kikoBy)) {
    const ok = (v: unknown): v is { level: number; streak: number } =>
      isObj(v) && typeof (v as { level: unknown }).level === 'number' && typeof (v as { streak: unknown }).streak === 'number' && (v as { level: number }).level >= 1 && (v as { level: number }).level <= 5
    out.kikoBy = Object.fromEntries(Object.entries(out.kikoBy as Record<string, unknown>).filter(([, v]) => ok(v)))
  } else delete out.kikoBy
  // Quien ya avanzó en un curso no tiene que repetir la unidad «Lo más básico» añadida después
  if (isObj(out.completed)) {
    const completed = { ...(out.completed as Record<string, boolean>) }
    for (const c of Object.values(COURSES)) {
      const basics = c.units.filter((u) => u.lessons[0]?.id.includes('-basics-')).flatMap((u) => u.lessons)
      const others = c.units.flatMap((u) => u.lessons).filter((l) => !l.id.includes('-basics-'))
      if (basics.length && others.some((l) => completed[l.id])) basics.forEach((l) => (completed[l.id] = true))
    }
    out.completed = completed
  }
  if (typeof out.freezes === 'number') out.freezes = Math.max(0, Math.min(MAX_FREEZES, Math.floor(out.freezes)))
  if (typeof out.hearts === 'number') {
    // Versiones anteriores: 5 vidas (cada una pasa a valer 4) y fuerza de 0 a 100 (se divide entre 5)
    const h = out.fuerzaV === 2 ? out.hearts : out.fuerzaV === 1 ? Math.round(out.hearts / 5) : out.hearts * 4
    out.hearts = Math.max(0, Math.min(PLANS.oro.max, Math.floor(h)))
  }
  out.fuerzaV = 2
  if (typeof out.planTier === 'string' && !(out.planTier in PLANS)) out.planTier = ''
  if (Array.isArray(out.pieces)) out.pieces = migrateToTiles(out.pieces as string[])
  return out as Partial<Progress>
}

/** Progreso completo a partir de datos guardados (localStorage o código de respaldo), ya validados. */
function fromSaved(data: unknown): Progress {
      const saved = sanitize(data)
      // Quien ya usaba la app antes de la bienvenida no tiene que pasar por ella
      const veteran = saved.onboarded === undefined && ((saved.xp ?? 0) > 0 || Object.keys(saved.completed ?? {}).length > 0)
      const base = { ...initialProgress(), ...saved, ...(veteran ? { onboarded: true } : {}) }
      // Partidas anteriores a los logros: se estiman los contadores a partir de lo ya hecho
      if (!saved.stats) base.stats = { ...emptyStats(), lessons: Object.keys(base.completed).length }
      if (saved.bestStreak === undefined) base.bestStreak = base.streak
      return checkStreak(regenHearts(base))
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return fromSaved(JSON.parse(raw))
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
  /** Gasta fuerza a mano (herramientas de prueba) */
  loseHeart: (amount?: number) => void
  /** Gasta la fuerza de un ejercicio (según el plan); devuelve la fuerza que queda */
  spendFuerza: (correct: boolean) => number
  /** Suma fuerza (combo de aciertos), sin pasar del máximo */
  gainFuerza: (amount: number) => void
  /** Anuncio de Kiko visto entero: +AD_FUERZA de fuerza; false si ya no quedan hoy */
  watchAd: () => boolean
  /** Plan pagado según el servidor (null = ninguno). Solo lo llama la app tras leer subscriptions. */
  setServerPlan: (plan: ServerPlan | null) => void
  /** Compra un plan de fuerza con gemas; devuelve si se pudo */
  buyPlan: (tier: PlanTier) => boolean
  /** Abre el cofre de una lección nueva (ya tirado o se tira ahora) y aplica el premio */
  openChest: (c?: ChestResult) => ChestResult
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
  /** Termina un repaso: +5 de fuerza, XP y quita de la lista los ejercicios ya repasados */
  completeReview: (exerciseIds: string[]) => void
  /** Videollamada terminada (cuenta para desafíos y logros) */
  recordCall: () => void
  buyFreeze: () => boolean
  /** Doble XP durante 15 minutos */
  buyBoost: () => boolean
  /** Compra una pieza de traje que falte; devuelve su nombre */
  buyPiece: () => string | null
  /** Abre el cofre de la meta diaria; devuelve las gemas (0 si no toca) */
  claimChest: () => number
  /** Termina una historia: XP (menos si ya se había hecho) y cuenta para la racha */
  finishStory: (id: string) => number
  dismissFreezeNotice: () => void
  /** Cobra un desafío diario cumplido (o el bonus 'all') */
  claimChallenge: (id: string) => void
  /** Logros recién desbloqueados, para avisar */
  newAchievements: Achievement[]
  dismissAchievement: () => void
  markHintTipSeen: () => void
  /** Termina una partida contra Kiko: XP, gemas, pieza del día y ajuste de nivel */
  finishChessGame: (result: GameResult, scenarioId: string, resigned?: boolean) => GameReward
  // Herramientas de prueba
  simulateStreakLoss: () => void
  grantPiece: () => string | null
  jumpToLevel: (level: LevelId) => void
  addGems: (n: number) => void
  reset: () => void
  /** Carga un código de respaldo; false si no es válido */
  importProgress: (code: string) => boolean
  /** Reemplaza el progreso por uno ya validado (p. ej. el de la nube) */
  replaceProgress: (p: Progress) => void
}

/** Código de respaldo: el progreso en JSON, codificado en base64 (admite tildes y emojis). */
export function progressToCode(p: Progress): string {
  const bytes = new TextEncoder().encode(JSON.stringify(p))
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return btoa(bin)
}

/** Lee un código de respaldo; null si no es válido. */
export function progressFromCode(code: string): Progress | null {
  try {
    const bin = atob(code.replace(/\s+/g, ''))
    return progressFromData(JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))))
  } catch {
    return null
  }
}

/** Valida un progreso que viene de fuera (código de respaldo o la nube); null si no lo parece. */
export function progressFromData(data: unknown): Progress | null {
  const s = sanitize(data)
  // Tiene que parecer un progreso de verdad, no cualquier JSON
  if (typeof s.xp !== 'number' || !s.completed || typeof s.course !== 'string') return null
  return fromSaved(data)
}

/** ¿Toca pieza en la lección nueva número n? Una cada 2 o 3, alternando. */
export const pieceDue = (n: number) => n % 5 === 2 || n % 5 === 0

/** Siguiente pieza de rompecabezas que se gana (null si ya están todos los trajes) */
export const nextPiece = (owned: string[]) => nextTile(owned)

/** Premio de una lección: repetirla es práctica (5 XP, sin gemas ni pieza); nueva da 10 XP (+5 si es perfecta), gemas y la siguiente pieza del evento. */
export function lessonRewardOf(p: Progress, lessonId: string, perfect: boolean) {
  const practice = !!p.completed[lessonId]
  const xp = practice ? PRACTICE_XP : 10 + (perfect ? 5 : 0)
  // Una pieza cada 2 o 3 lecciones nuevas (alternando: en la 2.ª, 5.ª, 7.ª, 10.ª…)
  const n = Object.keys(p.completed).length + 1
  const piece = practice || !pieceDue(n) ? null : nextPiece(p.pieces)
  const gems = practice ? 0 : piece ? 5 : 25
  return { practice, xp, gems, piece }
}

/** Premio de una partida contra Kiko y nuevo nivel de Kiko en esa partida (dos victorias seguidas suben, dos derrotas bajan). */
export function gameRewardOf(p: Progress, result: GameResult, scenarioId: string, resigned = false) {
  const win = result === 'win'
  const piece = win && dailyOf(p).wins === 0 ? nextPiece(p.pieces) : null
  // Rendirse no da XP ni cuenta como partida jugada (para el desafío diario)
  const xp = resigned ? 0 : GAME_XP + (win ? GAME_WIN_XP : 0)
  const gems = win ? GAME_WIN_GEMS : 0
  let { level, streak } = kikoFor(p, scenarioId)
  if (result === 'win') streak = Math.max(0, streak) + 1
  else if (result === 'loss') streak = Math.min(0, streak) - 1
  let levelChange = 0
  if (streak >= 2 && level < 5) (level++, (streak = 0), (levelChange = 1))
  else if (streak <= -2 && level > 1) (level--, (streak = 0), (levelChange = -1))
  return { win, xp, gems, piece, level, streak, levelChange }
}

const Ctx = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load)
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([])
  const ref = useRef(progress)
  ref.current = progress

  const update = useCallback((fn: (p: Progress) => Progress) => {
    let next = fn(ref.current)
    if (next.streak > next.bestStreak) next = { ...next, bestStreak: next.streak }
    const [withAch, fresh] = unlockAchievements(next)
    next = withAch
    if (fresh.length) setNewAchievements((q) => [...q, ...fresh])
    ref.current = next
    setProgress(next)
    return next
  }, [])

  // Logros que ya se cumplían al abrir (p. ej. partidas guardadas de antes)
  useEffect(() => {
    update((p) => p)
  }, [update])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  // Regeneración de corazones mientras la app está abierta
  useEffect(() => {
    const id = window.setInterval(() => {
      const next = checkStreak(regenHearts(ref.current))
      if (next !== ref.current) update(() => next)
    }, 15_000)
    return () => window.clearInterval(id)
  }, [update])

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      setCourse: (course) => update((p) => ({ ...p, course })),
      loseHeart: (amount = 1) =>
        update((p) => ({
          ...p,
          hearts: Math.max(0, p.hearts - amount),
          heartsUpdatedAt: p.hearts >= maxFuerza(p) ? Date.now() : p.heartsUpdatedAt,
        })),
      spendFuerza: (correct) => {
        const cost = fuerzaCost(ref.current, correct)
        const left = Math.max(0, ref.current.hearts - cost)
        if (cost > 0)
          update((p) => ({
            ...p,
            hearts: Math.max(0, p.hearts - cost),
            heartsUpdatedAt: p.hearts >= maxFuerza(p) ? Date.now() : p.heartsUpdatedAt,
          }))
        return left
      },
      gainFuerza: (amount) =>
        update((p) => {
          const max = maxFuerza(p)
          const hearts = Math.min(max, p.hearts + amount)
          return { ...p, hearts, heartsUpdatedAt: hearts >= max ? Date.now() : p.heartsUpdatedAt }
        }),
      watchAd: () => {
        if (adsLeft(ref.current) <= 0) return false
        update((p) => {
          const max = maxFuerza(p)
          const hearts = Math.min(max, p.hearts + AD_FUERZA)
          const today = dayKey()
          const n = (p.adsWatched?.day === today ? p.adsWatched.n : 0) + 1
          return { ...p, hearts, heartsUpdatedAt: hearts >= max ? Date.now() : p.heartsUpdatedAt, adsWatched: { day: today, n } }
        })
        return true
      },
      openChest: (rolled = rollChest()) => {
        const c: ChestResult = { ...rolled, tile: rolled.tier === 'comun' ? null : nextTile(ref.current.pieces, rolled.tier) }
        update((p) => applyChest(p, c))
        return c
      },
      setServerPlan: (plan) => {
        const before = verifiedServerPlan()?.tier ?? null
        setVerifiedServerPlan(plan)
        const now = verifiedServerPlan()
        update((p) => {
          let next: Progress = { ...p, paidTier: now?.tier ?? '', paidUntil: now?.until ?? 0 }
          if (now && now.tier !== before) {
            // Plan pagado recién confirmado: batería llena y, con Diamante, todos los trajes
            next = { ...next, hearts: maxFuerza(next), heartsUpdatedAt: Date.now() }
            if (PLANS[now.tier].allOutfits) next = { ...next, pieces: [...new Set([...next.pieces, ...EVERYTHING])] }
          }
          return regenHearts(next)
        })
      },
      buyPlan: (tier) => {
        const plan = PLANS[tier]
        if (ref.current.gems < plan.cost) return false
        update((p) => ({
          ...p,
          gems: p.gems - plan.cost,
          planTier: tier,
          // Si ya tenía ese plan, se suman los días
          planUntil: Math.max(Date.now(), p.planTier === tier ? p.planUntil : 0) + PLAN_DAYS * 24 * 60 * 60 * 1000,
          hearts: plan.max,
          heartsUpdatedAt: Date.now(),
          // Diamante: todos los trajes completos, para siempre
          pieces: plan.allOutfits ? [...new Set([...p.pieces, ...EVERYTHING])] : p.pieces,
        }))
        return true
      },
      refillHearts: (paid) => {
        if (paid && ref.current.gems < priceOf(ref.current, REFILL_COST)) return false
        update((p) => ({
          ...p,
          hearts: maxFuerza(p),
          heartsUpdatedAt: Date.now(),
          gems: paid ? p.gems - priceOf(p, REFILL_COST) : p.gems,
        }))
        return true
      },
      completeLesson: (lessonId, perfect) => {
        const p = ref.current
        const today = dayKey()
        // Repetir una lección ya completada es práctica: poco XP, sin gemas ni piezas
        const { practice, xp, gems, piece } = lessonRewardOf(p, lessonId, perfect)

        // Racha diaria
        const touched = touchStreak(p)
        let streak = touched.next.streak
        const streakIncreased = touched.increased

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

        update(() => ({
          ...bump(gainXp(p, xp), ...(perfect ? (['lessons', 'perfect'] as const) : (['lessons'] as const))),
          gems: p.gems + gems,
          streak,
          lastActiveDay: today,
          lostStreak,
          repair,
          completed: { ...p.completed, [lessonId]: true },
          pieces: piece ? addTile(p.pieces, piece) : p.pieces,
        }))

        return {
          practice,
          xp,
          gems,
          piece,
          outfit: piece ? (OUTFITS.find((o) => o.id === piece.outfitId) ?? null) : null,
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
          ...bump(gainXp(touchStreak(p).next, REVIEW_XP), 'reviews'),
          hearts: Math.min(maxFuerza(p), p.hearts + FUERZA_REVIEW),
          heartsUpdatedAt: p.hearts + FUERZA_REVIEW >= maxFuerza(p) ? Date.now() : p.heartsUpdatedAt,
          mistakes: p.mistakes.filter((m) => !ids.includes(m)),
        })),
      recordCall: () => update((p) => bump(touchStreak(p).next, 'calls')),
      buyFreeze: () => {
        const p = ref.current
        if (p.gems < priceOf(p, FREEZE_COST) || p.freezes >= MAX_FREEZES) return false
        update((q) => ({ ...q, gems: q.gems - priceOf(q, FREEZE_COST), freezes: q.freezes + 1 }))
        return true
      },
      buyBoost: () => {
        const p = ref.current
        if (p.gems < priceOf(p, BOOST_COST) || boostActive(p)) return false
        update((q) => ({ ...q, gems: q.gems - priceOf(q, BOOST_COST), boostUntil: Date.now() + BOOST_MS }))
        return true
      },
      buyPiece: () => {
        const p = ref.current
        const piece = nextPiece(p.pieces)
        if (!piece || p.gems < priceOf(p, PIECE_COST)) return null
        update((q) => ({ ...q, gems: q.gems - priceOf(q, PIECE_COST), pieces: addTile(q.pieces, piece) }))
        return piece.name
      },
      claimChest: () => {
        const p = ref.current
        const day = dayKey()
        if (p.chestDay === day || xpToday(p) < p.dailyGoal) return 0
        const gems = chestGems(day)
        update((q) => ({ ...q, gems: q.gems + gems, chestDay: day }))
        return gems
      },
      finishStory: (id) => {
        const xp = ref.current.storiesDone?.includes(id) ? PRACTICE_XP : STORY_XP
        update((p) => ({ ...gainXp(touchStreak(p).next, xp), storiesDone: [...new Set([...(p.storiesDone ?? []), id])] }))
        return xp
      },
      dismissFreezeNotice: () => update((p) => ({ ...p, freezeNotice: 0 })),
      claimChallenge: (id) =>
        update((p) => {
          const daily = dailyOf(p)
          if (daily.claimed.includes(id)) return p
          const list = challengesFor(daily.day)
          const todayXp = xpToday(p)
          const pp = { ...p, daily }
          if (id === ALL_DONE_ID) {
            if (!list.every((c) => daily.claimed.includes(c.id))) return p
            return {
              ...pp,
              daily: { ...daily, claimed: [...daily.claimed, id] },
              gems: p.gems + ALL_CHALLENGES_GEMS,
              freezes: Math.min(MAX_FREEZES, p.freezes + 1),
            }
          }
          const c = list.find((x) => x.id === id)
          if (!c || c.value(pp, todayXp) < c.target) return p
          return {
            ...pp,
            daily: { ...daily, claimed: [...daily.claimed, id] },
            gems: p.gems + c.gems,
            stats: { ...p.stats, challenges: p.stats.challenges + 1 },
          }
        }),
      newAchievements,
      dismissAchievement: () => setNewAchievements((q) => q.slice(1)),
      finishChessGame: (result, scenarioId, resigned = false) => {
        const p = ref.current
        const { win, xp, gems, piece, level, streak, levelChange } = gameRewardOf(p, result, scenarioId, resigned)
        update(() => ({
          ...(resigned ? p : bump(gainXp(touchStreak(p).next, xp), ...(win ? (['games', 'wins'] as const) : (['games'] as const)))),
          gems: p.gems + gems,
          pieces: piece ? addTile(p.pieces, piece) : p.pieces,
          kikoBy: { ...p.kikoBy, [scenarioId]: { level, streak } },
          // Nivel de partida para las mini partidas que aún no jugaste: el último que alcanzaste
          kiko: { level, streak: 0 },
          chessWon: win && !p.chessWon.includes(scenarioId) ? [...p.chessWon, scenarioId] : p.chessWon,
        }))
        return { xp, gems, piece, levelChange, level }
      },
      markHintTipSeen: () => update((p) => (p.hintTipSeen ? p : { ...p, hintTipSeen: true })),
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
        update((p) => ({ ...p, pieces: addTile(p.pieces, piece) }))
        return piece.name
      },
      jumpToLevel: (level) => update((p) => completeLevelsBefore(p, level)),
      addGems: (n) => update((p) => ({ ...p, gems: p.gems + n })),
      reset: () => update(() => initialProgress()),
      replaceProgress: (next) => {
        update(() => next)
      },
      importProgress: (code) => {
        const p = progressFromCode(code)
        if (!p) return false
        update(() => p)
        return true
      },
    }),
    [progress, update, newAchievements],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

/** Nivel de Kiko en una mini partida: el suyo; una partida que aún no jugaste empieza en el nivel 1 */
export function kikoFor(p: Progress, scenarioId: string): { level: number; streak: number } {
  return p.kikoBy?.[scenarioId] ?? { level: 1, streak: 0 }
}

export function useProgress() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress debe usarse dentro de <ProgressProvider>')
  return ctx
}

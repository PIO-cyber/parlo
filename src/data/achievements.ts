import type { CourseId, Progress } from '../types'
import { allLessons, isCourseLoaded, LESSON_COUNT } from './course'
import { ALL_TILES } from './outfits'

// ── Desafíos diarios ────────────────────────────────────────────────────────
export interface Challenge {
  id: string
  emoji: string
  title: string
  target: number
  gems: number
  /** Avance actual (se recorta a target al mostrarlo) */
  value: (p: Progress, todayXp: number) => number
}

const POOL: Challenge[] = [
  { id: 'lessons2', emoji: '📘', title: 'Completa 2 lecciones', target: 2, gems: 15, value: (p) => p.daily.lessons },
  { id: 'lessons3', emoji: '📚', title: 'Completa 3 lecciones', target: 3, gems: 25, value: (p) => p.daily.lessons },
  { id: 'perfect1', emoji: '🎯', title: 'Haz una lección sin errores', target: 1, gems: 20, value: (p) => p.daily.perfect },
  { id: 'perfect2', emoji: '💯', title: 'Haz 2 lecciones sin errores', target: 2, gems: 30, value: (p) => p.daily.perfect },
  { id: 'goal', emoji: '⭕', title: 'Cumple tu meta diaria', target: 1, gems: 20, value: (p, xp) => (xp >= p.dailyGoal ? 1 : 0) },
  { id: 'xp40', emoji: '⚡', title: 'Gana 40 XP hoy', target: 40, gems: 25, value: (_, xp) => xp },
  { id: 'review', emoji: '🔁', title: 'Repasa tus errores una vez', target: 1, gems: 15, value: (p) => p.daily.reviews },
  { id: 'call', emoji: '📹', title: 'Termina una videollamada con Kiko', target: 1, gems: 30, value: (p) => p.daily.calls },
  { id: 'game', emoji: '♟️', title: 'Juega una partida contra Kiko', target: 1, gems: 25, value: (p) => p.daily.games },
]

/** Bonus por completar los tres desafíos del día */
export const ALL_DONE_ID = 'all'

/** Tres desafíos distintos, siempre los mismos para un mismo día. */
export function challengesFor(day: string): Challenge[] {
  // FNV-1a + mulberry32: pseudoaleatorio pero estable para cada fecha
  let h = 2166136261
  for (const ch of day) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0
  const rand = () => {
    h = (h + 0x6d2b79f5) >>> 0
    let t = Math.imul(h ^ (h >>> 15), 1 | h)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const pool = [...POOL]
  const out: Challenge[] = []
  while (out.length < 3) {
    const [c] = pool.splice(Math.floor(rand() * pool.length), 1)
    // no dos desafíos del mismo tipo (p. ej. 2 y 3 lecciones)
    if (!out.some((o) => o.id.replace(/\d/g, '') === c.id.replace(/\d/g, ''))) out.push(c)
  }
  return out
}

// ── Logros ──────────────────────────────────────────────────────────────────
export interface Achievement {
  id: string
  emoji: string
  title: string
  description: string
  gems: number
  /** Avance hacia el logro: [actual, objetivo] */
  progress: (p: Progress) => [number, number]
}

const startedCourse = (p: Progress, c: CourseId) => Object.keys(p.completed).some((id) => id.startsWith(`${c}-`))
// Un curso sin cargar no cuenta como terminado (sin lecciones, every() daría true)
const finishedCourse = (p: Progress, c: CourseId) => isCourseLoaded(c) && allLessons(c).every((l) => p.completed[l.id])
const doneIn = (p: Progress, c: CourseId) =>
  isCourseLoaded(c) ? allLessons(c).filter((l) => p.completed[l.id]).length : Object.keys(p.completed).filter((id) => id.startsWith(`${c}-`) && p.completed[id]).length
const ALL_COURSES: CourseId[] = ['de', 'en', 'code', 'chess']

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first', emoji: '🐣', title: 'Primer paso', description: 'Completa tu primera lección', gems: 10, progress: (p) => [p.stats.lessons, 1] },
  { id: 'lessons10', emoji: '📗', title: 'Estudiante', description: 'Completa 10 lecciones', gems: 30, progress: (p) => [p.stats.lessons, 10] },
  { id: 'lessons50', emoji: '🎓', title: 'Sabio', description: 'Completa 50 lecciones', gems: 100, progress: (p) => [p.stats.lessons, 50] },
  { id: 'perfect5', emoji: '🎯', title: 'Perfeccionista', description: 'Termina 5 lecciones sin errores', gems: 30, progress: (p) => [p.stats.perfect, 5] },
  { id: 'perfect25', emoji: '💎', title: 'Impecable', description: 'Termina 25 lecciones sin errores', gems: 100, progress: (p) => [p.stats.perfect, 25] },
  { id: 'streak3', emoji: '🔥', title: 'En llamas', description: 'Consigue una racha de 3 días', gems: 20, progress: (p) => [p.bestStreak, 3] },
  { id: 'streak7', emoji: '🌋', title: 'Semana de fuego', description: 'Consigue una racha de 7 días', gems: 50, progress: (p) => [p.bestStreak, 7] },
  { id: 'streak30', emoji: '☄️', title: 'Imparable', description: 'Consigue una racha de 30 días', gems: 200, progress: (p) => [p.bestStreak, 30] },
  { id: 'xp100', emoji: '⚡', title: 'Cargado', description: 'Gana 100 XP en total', gems: 20, progress: (p) => [p.xp, 100] },
  { id: 'xp1000', emoji: '🌩️', title: 'Tormenta de XP', description: 'Gana 1000 XP en total', gems: 150, progress: (p) => [p.xp, 1000] },
  { id: 'review5', emoji: '🔁', title: 'Aprender del error', description: 'Haz 5 repasos', gems: 30, progress: (p) => [p.stats.reviews, 5] },
  { id: 'call3', emoji: '📹', title: 'Conversador', description: 'Termina 3 videollamadas con Kiko', gems: 40, progress: (p) => [p.stats.calls, 3] },
  { id: 'challenges10', emoji: '🏅', title: 'Retador', description: 'Completa 10 desafíos diarios', gems: 50, progress: (p) => [p.stats.challenges, 10] },
  { id: 'kiko1', emoji: '🦊', title: 'Jaque al zorro', description: 'Gana una partida contra Kiko', gems: 30, progress: (p) => [p.stats.wins, 1] },
  { id: 'kiko10', emoji: '♛', title: 'Domador de zorros', description: 'Gana 10 partidas contra Kiko', gems: 100, progress: (p) => [p.stats.wins, 10] },
  { id: 'kiko5', emoji: '🧠', title: 'Contra el maestro', description: 'Sube a Kiko hasta el nivel 5', gems: 150, progress: (p) => [p.kiko.level, 5] },
  { id: 'shield', emoji: '🧊', title: 'A salvo', description: 'Un protector salvó tu racha', gems: 20, progress: (p) => [p.stats.freezesUsed, 1] },
  {
    id: 'polyglot', emoji: '🌍', title: 'Políglota', description: 'Completa lecciones de alemán e inglés', gems: 40,
    progress: (p) => [Number(startedCourse(p, 'de')) + Number(startedCourse(p, 'en')), 2],
  },
  {
    id: 'explorer', emoji: '🧭', title: 'Explorador', description: 'Completa una lección en los 4 cursos', gems: 60,
    progress: (p) => [ALL_COURSES.filter((c) => startedCourse(p, c)).length, 4],
  },
  {
    id: 'grandmaster', emoji: '♚', title: 'Gran maestro', description: 'Termina todo el curso de ajedrez', gems: 150,
    progress: (p) => [Math.min(doneIn(p, 'chess'), LESSON_COUNT.chess), LESSON_COUNT.chess],
  },
  {
    id: 'graduate', emoji: '🏆', title: 'Graduado', description: 'Termina un curso completo', gems: 150,
    progress: (p) => [ALL_COURSES.some((c) => finishedCourse(p, c)) ? 1 : 0, 1],
  },
  { id: 'fashion', emoji: '👗', title: 'Con estilo', description: 'Consigue todas las piezas del armario', gems: 100, progress: (p) => [ALL_TILES.filter((t) => p.pieces.includes(t.id)).length, ALL_TILES.length] },
]

export const isUnlocked = (a: Achievement, p: Progress) => {
  const [v, t] = a.progress(p)
  return v >= t
}

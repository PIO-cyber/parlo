import { useSyncExternalStore } from 'react'
import type { Course, CourseId, Exercise, Unit } from '../types'
import { chess } from './courses/chess'
import { english } from './courses/english'

export { LEVEL_LABEL } from './builders'

// ── 🇩🇪 ALEMÁN ──────────────────────────────────────────────────────────────
const german: Course = {
  id: 'de',
  name: 'Alemán',
  flag: '🇩🇪',
  speechLang: 'de-DE',
  voiceInstruction: 'Dilo en alemán',
  info: 'Saludos, viajes, trabajo y conversación real.',
  levelQuestion: '¿Cuánto alemán sabes ya?',
  hintsQuotedOnly: true,
  hintListLabel: 'Palabras en alemán de esta lección.',
  callIntro: 'Kiko te hará preguntas en alemán. Respóndele en voz alta.',
  callPlaceholder: 'O escribe tu respuesta en alemán…',
  llmStyle: 'Habla SOLO en alemán adaptado al nivel {level} del estudiante (hispanohablante). Incluye en "translation" la traducción al español.',
  units: [],
}

// ── 💻 PROGRAMACIÓN ─────────────────────────────────────────────────────────
const programming: Course = {
  id: 'code',
  name: 'Programación',
  flag: '💻',
  speechLang: 'en-US',
  voiceInstruction: 'Di el término en inglés',
  info: 'Variables, funciones, algoritmos y Git, con ejemplos de código.',
  levelQuestion: '¿Cuánto sabes ya de programación?',
  hintsQuotedOnly: false,
  hintListLabel: 'Términos de programación de esta lección.',
  callIntro: 'Kiko te hará una entrevista técnica. Respóndele en voz alta en español.',
  callPlaceholder: 'O escribe tu respuesta…',
  llmStyle: 'Habla en español. Eres un entrevistador técnico de programación de nivel {level}. Deja "translation" vacío.',
  units: [],
}

export const COURSES: Record<CourseId, Course> = { de: german, en: english, code: programming, chess }

// ── Carga por curso: las lecciones de cada curso se descargan solo al abrirlo ──
const LOADERS: Record<CourseId, () => Promise<{ units: Unit[] }>> = {
  de: () => import('./courses/germanUnits'),
  en: () => import('./courses/englishUnits'),
  code: () => import('./courses/codeUnits'),
  chess: () => import('./courses/chessUnits'),
}
/** Lecciones de cada curso, para logros y barras de progreso cuando el curso aún no se cargó */
export const LESSON_COUNT: Record<CourseId, number> = { de: 242, en: 242, code: 242, chess: 242 }

const loaded = new Set<CourseId>()
const pending = new Map<CourseId, Promise<void>>()
const listeners = new Set<() => void>()

export const isCourseLoaded = (id: CourseId) => loaded.has(id)

export function loadCourse(id: CourseId): Promise<void> {
  if (loaded.has(id)) return Promise.resolve()
  let p = pending.get(id)
  if (!p) {
    p = LOADERS[id]()
      .then((m) => {
        COURSES[id].units = m.units
        loaded.add(id)
        listeners.forEach((l) => l())
      })
      .catch((e) => {
        pending.delete(id) // se puede reintentar (p. ej. sin conexión)
        throw e
      })
    pending.set(id, p)
  }
  return p
}

export const loadAllCourses = () => Promise.all((Object.keys(LOADERS) as CourseId[]).map(loadCourse))

/** true cuando las lecciones del curso ya están cargadas (y vuelve a pintar al cargarse) */
export function useCourseLoaded(id: CourseId): boolean {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => loaded.has(id),
  )
}

export const allLessons = (course: CourseId) => COURSES[course].units.flatMap((u) => u.lessons)

/** Busca un ejercicio por su id en cualquier curso. */
export function findExercise(id: string): Exercise | undefined {
  for (const c of Object.values(COURSES))
    for (const u of c.units) for (const l of u.lessons) for (const ex of l.exercises) if (ex.id === id) return ex
  return undefined
}

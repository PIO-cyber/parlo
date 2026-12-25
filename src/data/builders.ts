import type { CourseId, Exercise, Lesson, LevelId, Unit } from '../types'
import { EXPLANATIONS } from './explanations'

// ── Helpers para escribir ejercicios de forma compacta ──────────────────────
export const mc = (
  prompt: string,
  options: string[],
  answer: string,
  extra: { display?: string; code?: boolean; speak?: string; why?: string; alt?: string[] } = {},
): Exercise => ({ kind: 'choice', prompt, options, answer, ...extra })

export const ord = (
  prompt: string,
  display: string,
  answer: string | string[],
  distractors: string[],
  opts: { code?: boolean; why?: string } = {},
): Exercise => ({
  kind: 'order',
  prompt,
  display,
  answer: Array.isArray(answer) ? answer : answer.split(' '),
  distractors,
  code: opts.code ?? false,
  why: opts.why,
})

export const voz = (emoji: string, concept: string, answers: string[], hint: string, prompt = ''): Exercise => ({
  kind: 'voice',
  prompt,
  emoji,
  concept,
  answers,
  hint,
})

/** Emparejar palabras con su significado */
export const match = (pairs: [string, string][], prompt = 'Empareja cada palabra con su significado'): Exercise => ({
  kind: 'match',
  prompt,
  pairs,
})

/** Ejercicio con tablero de ajedrez */
export const tab = (prompt: string, fen: string, mode: 'square' | 'move', answer: string[], why?: string): Exercise => ({
  kind: 'board',
  prompt,
  fen,
  mode,
  answer,
  why,
})

/** Escribir la respuesta */
export const escribe = (prompt: string, answers: string[], display?: string): Exercise => ({ kind: 'write', prompt, answers, display })

/**
 * En los cursos de idiomas, cada lección se alarga con ejercicios de recordar (no solo reconocer):
 * escribir la traducción y escuchar sin texto, sacados de sus propias preguntas.
 * Van al final para no cambiar los ids de los ejercicios que ya existían.
 */
function withRecall(exercises: Exercise[], target = 9): Exercise[] {
  const sayIt = exercises.filter(
    (e): e is Extract<Exercise, { kind: 'choice' }> => e.kind === 'choice' && e.prompt.startsWith('¿Cómo se dice'),
  )
  const meaning = exercises.filter(
    (e): e is Extract<Exercise, { kind: 'choice' }> => e.kind === 'choice' && e.prompt.startsWith('¿Qué significa') && !e.answer.includes('?'),
  )
  const noQ = (t: string) => t.replace(/\s*\?\s*$/, '')
  // Escribir en el idioma: lo que antes se elegía entre 4
  const writeSay = sayIt.slice(0, 2).map((e) => escribe(noQ(e.prompt.replace('¿Cómo se dice', 'Escribe cómo se dice')), [e.answer, ...(e.alt ?? [])]))
  // Escribir en español lo que significa
  const writeMeaning = meaning.slice(0, 1).map((e) =>
    escribe(noQ(e.prompt.replace(/^¿Qué significa\??/, 'Escribe en español qué significa')), [e.answer, ...(e.alt ?? [])], /«[^»]*»/.test(e.prompt) ? undefined : e.display),
  )
  // Escuchar sin ver el texto: elegir lo que oíste, o qué significa lo que oíste
  const listens: Exercise[] = [
    ...[...sayIt].reverse().map((e): Exercise => ({ kind: 'choice', prompt: 'Escucha y elige lo que oíste', options: e.options, answer: e.answer, speak: e.answer, listen: true })),
    ...meaning
      .map((e) => ({ e, heard: e.prompt.match(/«([^»]*)»/)?.[1] ?? e.display }))
      .filter(({ heard }) => !!heard && !/[¿?]/.test(heard!))
      .map(({ e, heard }): Exercise => ({ kind: 'choice', prompt: 'Escucha: ¿qué significa?', options: e.options, answer: e.answer, speak: heard, listen: true })),
  ]
  // Orden de prioridad: así cada lección tiene al menos uno de escribir y uno de escuchar
  const queue = [writeSay[0], listens[0], writeMeaning[0], writeSay[1], ...listens.slice(1)].filter((e): e is Exercise => !!e)
  const extra = queue.slice(0, Math.max(0, target - exercises.length))
  return [...exercises, ...extra]
}

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'
export const EMPTY_FEN = '8/8/8/8/8/8/8/8'

const UNIT_STYLE: Record<LevelId, { color: string; shadow: string; label: string }> = {
  beginner: { color: '#58CC02', shadow: '#58A700', label: 'Principiante' },
  intermediate: { color: '#1CB0F6', shadow: '#1899D6', label: 'Intermedio' },
  advanced: { color: '#CE82FF', shadow: '#A568CC', label: 'Avanzado' },
}

export const LEVEL_LABEL: Record<LevelId, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
}

export const unit = (
  course: CourseId,
  level: LevelId,
  title: string,
  subtitle: string,
  lessons: Omit<Lesson, 'id'>[],
  key: string = level,
): Unit => ({
  level,
  title,
  subtitle,
  color: UNIT_STYLE[level].color,
  shadow: UNIT_STYLE[level].shadow,
  lessons: (() => {
    const lang = course === 'de' || course === 'en'
    const ids = lessons.map((_, i) => `${course}-${key}-${i + 1}`)
    // Lo propio de cada lección, con su id (los repasos se cuelgan al final y no cambian estos ids)
    const own = lessons.map((l, i) => {
      const base = lang ? withRecall(l.exercises) : l.exercises
      return base.map((ex, j) => ({ ...ex, id: `${ids[i]}-${j + 1}`, why: ex.why ?? EXPLANATIONS[`${ids[i]}-${j + 1}`] }))
    })
    return lessons.map((l, i) => {
      const target = lang ? 12 : 8
      const mine = own[i]
      // Repaso: lo de la lección anterior de la unidad (en la primera, sus propias preguntas otra vez)
      const from = (i > 0 ? own[i - 1].slice(0, lessons[i - 1].exercises.length) : mine).filter((e) => e.kind !== 'voice')
      const extra = from.slice(0, Math.max(0, target - mine.length)).map((ex, k): Exercise => {
        const id = `${ids[i]}-${mine.length + k + 1}`
        const prompt = `🔁 Repaso: ${ex.prompt}`
        if (ex.kind === 'choice') return { ...ex, id, prompt, options: [...ex.options.slice(1), ex.options[0]] }
        return { ...ex, id, prompt } as Exercise
      })
      return { ...l, id: ids[i], exercises: [...mine, ...extra] }
    })
  })(),
})

import type { CourseId, Exercise, Lesson, LevelId, Unit } from '../types'
import { EXPLANATIONS } from './explanations'

// ── Helpers para escribir ejercicios de forma compacta ──────────────────────
export const mc = (
  prompt: string,
  options: string[],
  answer: string,
  extra: { display?: string; code?: boolean; speak?: string; why?: string } = {},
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
  lessons: lessons.map((l, i) => {
    const id = `${course}-${key}-${i + 1}`
    return { ...l, id, exercises: l.exercises.map((ex, j) => {
        const exId = `${id}-${j + 1}`
        return { ...ex, id: exId, why: ex.why ?? EXPLANATIONS[exId] }
      }) }
  }),
})

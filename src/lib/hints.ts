import { createContext } from 'react'
import { COURSES } from '../data/course'
import { glossaryKey, wordsWithHints } from '../data/glossary'
import type { CourseId, Exercise } from '../types'
import { normalize } from './matching'

/** Respuestas del ejercicio en pantalla: las pistas no deben revelarlas. Vacío = sin restricción. */
export const HintAnswers = createContext<string[]>([])

/** ¿El significado contiene alguna de las respuestas? (p. ej. «guten Morgen = buenos días» en «¿Qué significa Guten Morgen?») */
export function meaningReveals(meaning: string, answers: string[]): boolean {
  const m = ` ${normalize(meaning)} `
  return answers.some((a) => {
    const n = normalize(a)
    return n.length > 0 && m.includes(` ${n} `)
  })
}

/** ¿La palabra forma parte de alguna respuesta? (p. ej. «Hallo» cuando la respuesta es «Hallo») */
export function wordInAnswers(word: string, answers: string[]): boolean {
  const w = normalize(word)
  return w.length > 0 && answers.some((a) => normalize(a).split(' ').includes(w))
}

/** Textos de un ejercicio donde buscar palabras con pista. En alemán, del enunciado en español solo cuenta lo que va entre «». */
export function hintTexts(ex: Exercise, code: boolean): string[] {
  const prompt = code ? [ex.prompt] : (ex.prompt.match(/«[^»]*»/g) ?? [])
  switch (ex.kind) {
    case 'choice':
      return [...prompt, ...(ex.display && (code || !ex.code) ? [ex.display] : []), ...(code ? ex.options : [ex.answer, ...ex.options.filter((o) => !/[¿?áéíóúñ]/.test(o))])]
    case 'order':
      return [...prompt, ...(code ? [ex.display] : []), ...ex.answer]
    case 'voice':
      return [ex.hint]
    case 'board':
      return [ex.prompt]
    case 'match':
      return []
    case 'write':
      return [...prompt, ...(ex.display ? [ex.display] : []), ...ex.answers]
  }
}


/** Textos que se ven subrayados en pantalla: el enunciado (en idiomas, lo que va entre «») y el texto que lo acompaña. */
function shownTexts(ex: Exercise, code: boolean): string[] {
  const prompt = code ? [ex.prompt] : (ex.prompt.match(/«[^»]*»/g) ?? [])
  if (ex.kind === 'choice' && ex.listen) return []
  return (ex.kind === 'choice' || ex.kind === 'write') && ex.display ? [...prompt, ex.display] : prompt
}

/** Palabras nuevas de la lección en pantalla (claves del glosario): se marcan en morado. */
export const NewWords = createContext<Set<string>>(new Set())

const firstSeen = new Map<CourseId, Map<string, string>>()

/** Cuántas palabras del curso ya se vieron en lecciones terminadas. */
export function learnedWordCount(course: CourseId, completed: Record<string, true>): number {
  newWordsOf(course, '')
  let n = 0
  for (const id of firstSeen.get(course)!.values()) if (completed[id]) n++
  return n
}

/** Palabras con pista que aparecen por primera vez en esta lección (en el orden del curso). */
export function newWordsOf(course: CourseId, lessonId: string): Set<string> {
  let map = firstSeen.get(course)
  if (!map) {
    map = new Map()
    const c = COURSES[course]
    for (const u of c.units)
      for (const l of u.lessons)
        for (const w of wordsWithHints(course, l.exercises.flatMap((e) => shownTexts(e, !c.hintsQuotedOnly)))) {
          const k = glossaryKey(w.word)
          if (!map.has(k)) map.set(k, l.id)
        }
    firstSeen.set(course, map)
  }
  return new Set([...map].filter(([, id]) => id === lessonId).map(([k]) => k))
}

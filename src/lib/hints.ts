import { createContext } from 'react'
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

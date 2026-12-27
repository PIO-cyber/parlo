// ── Herramientas para escribir unidades de Programación ──
import type { Exercise, LevelId, Unit } from '../../types'
import { match, mc, ord, unit } from '../builders'

let n = 0
/** Gira las opciones para que la correcta no esté siempre en el mismo sitio (fijo: los ids no cambian) */
const spin = (opts: string[]) => {
  const k = n++ % opts.length
  return opts.map((_, i) => opts[(i + k) % opts.length])
}
/** Pregunta de concepto: la primera opción es la correcta */
export const Q = (q: string, ok: string, ...bad: string[]): Exercise => mc(q, spin([ok, ...bad]), ok)
/** ¿Qué muestra? con código JavaScript (se comprueba en las pruebas ejecutándolo) */
export const C = (q: string, code: string, ok: string, ...bad: string[]): Exercise => mc(q, spin([ok, ...bad]), ok, { display: code, code: true })
/** Pregunta sobre un fragmento que no es JavaScript (SQL, terminal, Python…): no se ejecuta */
export const T = (q: string, code: string, ok: string, ...bad: string[]): Exercise => mc(q, spin([ok, ...bad]), ok, { display: code, code: true, why: undefined })
/** Ordenar código: piezas separadas por espacios */
export const O = (prompt: string, answer: string, distractors: string, lang = 'JavaScript'): Exercise =>
  ord(prompt, lang, answer.split(' '), distractors.split(' '), { code: true })
/** Emparejar «término = significado; …» */
export const M = (pairs: string): Exercise =>
  match(
    pairs.split(';').map((p): [string, string] => {
      const i = p.indexOf(' = ')
      return [p.slice(0, i).trim(), p.slice(i + 3).trim()]
    }),
    'Empareja cada término con lo que hace',
  )

interface CodeUnit {
  key: string
  stage: 1 | 2 | 3
  level: LevelId
  title: string
  subtitle: string
  lessons: { title: string; emoji: string; exercises: Exercise[] }[]
}
export const U = (key: string, stage: 1 | 2 | 3, level: LevelId, title: string, subtitle: string, lessons: CodeUnit['lessons']): CodeUnit => ({ key, stage, level, title, subtitle, lessons })
export const L = (title: string, emoji: string, ...exercises: Exercise[]) => ({ title, emoji, exercises })
export const build = (list: CodeUnit[]): Unit[] => list.map((u) => ({ ...unit('code', u.level, u.title, u.subtitle, u.lessons, u.key), stage: u.stage }))

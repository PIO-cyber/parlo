import { describe, expect, it } from 'vitest'
import { units as de } from '../data/courses/germanUnits'
import { units as code } from '../data/courses/codeUnits'

const all = [...de, ...code].flatMap((u) => u.lessons.flatMap((l) => l.exercises))

describe('repasos variados', () => {
  it('hay ejercicios de completar, dictado y verdadero o falso', () => {
    expect(all.some((e) => e.prompt.startsWith('✏️ Completa'))).toBe(true)
    expect(all.some((e) => e.kind === 'write' && e.speak)).toBe(true)
    expect(all.some((e) => e.prompt === '✅ ¿Verdadero o falso?')).toBe(true)
  })
  it('las respuestas de opciones están siempre entre las opciones', () => {
    for (const e of all) if (e.kind === 'choice') expect(e.options).toContain(e.answer)
  })
  it('los huecos tienen opciones distintas', () => {
    for (const e of all) if (e.kind === 'choice') expect(new Set(e.options).size).toBe(e.options.length)
  })
})

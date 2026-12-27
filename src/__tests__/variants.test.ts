import { describe, expect, it } from 'vitest'
import { units as de } from '../data/courses/germanUnits'
import { units as code } from '../data/courses/codeUnits'
import { units as en } from '../data/courses/englishUnits'

const all = [...de, ...en, ...code].flatMap((u) => u.lessons.flatMap((l) => l.exercises))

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

describe('historias', () => {
  it('cada pregunta tiene la respuesta entre opciones distintas', async () => {
    const { STORIES } = await import('../data/stories')
    for (const list of Object.values(STORIES))
      for (const s of list) {
        expect(s.steps[0].type).toBe('line')
        for (const st of s.steps)
          if (st.type === 'q') {
            expect(st.options).toContain(st.answer)
            expect(new Set(st.options).size).toBe(st.options.length)
          }
      }
  })
})

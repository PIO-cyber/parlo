import { describe, expect, it } from 'vitest'

describe('ejercicios de repaso', () => {
  it('ningún verdadero o falso pregunta «¿Qué significa?» sin decir qué', async () => {
    const { allLessons, loadCourse } = await import('../data/course')
    const bad: string[] = []
    for (const c of ['de', 'en', 'code', 'chess'] as const) {
      await loadCourse(c)
      for (const l of allLessons(c))
        for (const e of l.exercises)
          if (e.kind === 'choice' && e.prompt.includes('Verdadero o falso') && /^[^«]*(significa|dice)\?\s*→/.test(e.display ?? '')) bad.push(`${e.id}: ${e.display}`)
    }
    expect(bad).toEqual([])
  }, 60_000)
})

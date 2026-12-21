/** Normaliza texto para comparar respuestas habladas o escritas. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita tildes y diéresis
    .replace(/[-_]/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = tmp
    }
  }
  return prev[b.length]
}

export function similarity(a: string, b: string): number {
  const max = Math.max(a.length, b.length)
  return max === 0 ? 1 : 1 - levenshtein(a, b) / max
}

/**
 * ¿Alguna de las transcripciones coincide con alguna respuesta aceptada?
 * Tolera pequeñas diferencias de reconocimiento y palabras de relleno alrededor.
 */
export function matchesSpoken(transcripts: string[], answers: string[]): boolean {
  const heard = transcripts.map(normalize).filter(Boolean)
  const valid = answers.map(normalize)
  return heard.some((h) =>
    valid.some((v) => {
      if (h === v) return true
      if (` ${h} `.includes(` ${v} `)) return true
      const compactH = h.replace(/\s/g, '')
      const compactV = v.replace(/\s/g, '')
      if (compactH === compactV) return true
      return similarity(compactH, compactV) >= 0.75
    }),
  )
}

/** ¿La respuesta contiene alguna palabra clave? (lista vacía = todo vale) */
export function containsKeyword(text: string, keywords: string[]): boolean {
  if (keywords.length === 0) return normalize(text).length > 0
  // Coincidencia por inicio de palabra: «asincron» acepta «asincronía», «asíncrono»…
  const t = ` ${normalize(text)} `
  return keywords.some((k) => t.includes(` ${normalize(k)}`))
}

/**
 * ¿La respuesta se parece a alguna palabra clave aunque no la acierte? Sirve para decir
 * «casi» solo cuando de verdad está cerca (una errata), y no ante cualquier respuesta.
 */
export function nearKeyword(text: string, keywords: string[]): boolean {
  const words = normalize(text).split(' ').filter((w) => w.length >= 3)
  return keywords.some((k) => {
    const key = normalize(k)
    if (key.length < 3) return false
    return words.some((w) => similarity(w.slice(0, key.length + 2), key) >= 0.7 || similarity(w, key) >= 0.7)
  })
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

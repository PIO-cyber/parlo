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

export function levenshtein(a: string, b: string): number {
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

/** Distancia de escritura: como levenshtein, pero dos letras cambiadas de sitio («Dnake») cuentan como un solo error. */
export function typoDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)))
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  return d[a.length][b.length]
}

/**
 * Respuesta escrita: exacta (sin contar mayúsculas, tildes ni signos), con un error pequeño
 * (una letra de más, de menos, cambiada o dos letras al revés, en respuestas de 4 letras o más) o mal.
 */
export function checkWritten(text: string, answers: string[]): { result: 'exact' | 'typo' | 'wrong'; answer: string } {
  const got = normalize(text)
  const exact = answers.find((a) => normalize(a) === got)
  if (exact) return { result: 'exact', answer: exact }
  const near = answers.find((a) => normalize(a).replace(/\s/g, '').length >= 4 && typoDistance(normalize(a), got) === 1)
  return near ? { result: 'typo', answer: near } : { result: 'wrong', answer: answers[0] }
}

export function similarity(a: string, b: string): number {
  const max = Math.max(a.length, b.length)
  return max === 0 ? 1 : 1 - levenshtein(a, b) / max
}

/**
 * ¿Alguna de las transcripciones coincide con alguna respuesta aceptada?
 * Tolera pequeñas diferencias de reconocimiento y palabras de relleno alrededor.
 */
// El reconocimiento de voz a veces escribe cifras («5») o confunde palabras cortas que suenan igual («five» → «fight»)
const NUMBER_WORDS: Record<string, string[]> = {
  '0': ['zero', 'null'], '1': ['one', 'eins'], '2': ['two', 'zwei'], '3': ['three', 'drei'], '4': ['four', 'vier'],
  '5': ['five', 'funf'], '6': ['six', 'sechs'], '7': ['seven', 'sieben'], '8': ['eight', 'acht'], '9': ['nine', 'neun'],
  '10': ['ten', 'zehn'], '11': ['eleven', 'elf'], '12': ['twelve', 'zwolf'], '20': ['twenty', 'zwanzig'], '100': ['hundred', 'one hundred', 'hundert'],
}
const SOUNDS_LIKE: Record<string, string[]> = {
  five: ['fight', 'fife', 'fine', 'fives', 'hive'], two: ['to', 'too'], four: ['for', 'fore'], eight: ['ate'],
  one: ['won'], three: ['tree', 'free'], six: ['sex', 'sticks', 'sicks'], nine: ['night', 'nein'], ten: ['tan', 'then'],
  hi: ['high'], bye: ['by', 'buy'], eins: ['ein'], drei: ['dry'], sechs: ['sex'],
}
/** Cambia las cifras por palabras para comparar «5» con «five» */
const spellNumbers = (h: string) => h.replace(/\d+/g, (d) => NUMBER_WORDS[d]?.[0] ?? d)

export function matchesSpoken(transcripts: string[], answers: string[]): boolean {
  const valid0 = answers.map(normalize)
  // Las variantes (cifras y palabras que suenan igual) se prueban como si fueran lo oído
  const heard = transcripts
    .map(normalize)
    .filter(Boolean)
    .flatMap((h) => {
      const out = [h, spellNumbers(h)]
      for (const d of h.match(/\d+/g) ?? []) for (const w of NUMBER_WORDS[d] ?? []) out.push(h.replace(d, w))
      for (const v of valid0) if ((SOUNDS_LIKE[v] ?? []).some((s) => ` ${h} `.includes(` ${s} `))) out.push(v)
      return out
    })
  const valid = valid0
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

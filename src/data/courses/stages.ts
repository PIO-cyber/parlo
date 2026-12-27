// ── Unidades de Etapa 1 y Etapa 2 de Alemán e Inglés, generadas desde el vocabulario ──
import type { Exercise, Unit } from '../../types'
import { addGlossary, glossaryKey } from '../glossary'
import { match, mc, ord, unit } from '../builders'
import { STAGE1_BEGINNER, STAGE1_INTERMEDIATE, STAGE2, type VocabUnit } from './stagesData'
import { STAGE1_MORE_BEGINNER, STAGE1_MORE_INTERMEDIATE } from './stagesMore1'
import { STAGE2_MORE } from './stagesMore2'
import { STAGE3_A } from './stagesMore3a'
import { STAGE3_B } from './stagesMore3b'

const S1B = [...STAGE1_BEGINNER, ...STAGE1_MORE_BEGINNER]
const S1I = [...STAGE1_INTERMEDIATE, ...STAGE1_MORE_INTERMEDIATE]
const S2 = [...STAGE2.filter((u) => u.level === 'intermediate'), ...STAGE2_MORE.filter((u) => u.level === 'intermediate'), ...STAGE2.filter((u) => u.level !== 'intermediate'), ...STAGE2_MORE.filter((u) => u.level !== 'intermediate')]
const S3 = [...STAGE3_A, ...STAGE3_B]

type Lang = 'de' | 'en'
interface Item {
  es: string
  t: string
}

const parse = (block: string, lang: Lang): Item[] =>
  block
    .trim()
    .split('\n')
    .map((line) => line.split('|').map((s) => s.trim()))
    .map(([es, de, en]) => ({ es, t: lang === 'de' ? de : en }))

/** Gira una lista para repartir la respuesta correcta en distintas posiciones (siempre igual: los ids no cambian) */
const rotate = <T,>(arr: T[], n: number) => arr.map((_, i) => arr[(i + n) % arr.length])

const ARTICLES = /^(der|die|das|el|la|los|las|to)\s+/i
/** Respuestas también válidas al escribir: sin artículo («Bahnhof», «estación», «clean») */
const altOf = (s: string) => {
  const bare = s.replace(ARTICLES, '').replace(/\s*\(.*\)$/, '')
  return bare !== s ? [bare] : []
}
const tokens = (s: string) => s.replace(/[¿?¡!.,]/g, '').split(/\s+/).filter(Boolean)

function lessonExercises(u: VocabUnit, li: number, lang: Lang): Exercise[] {
  const w = parse(u.lessons[li].words, lang)
  const s = parse(u.lessons[li].sentences, lang)
  const otherSentences = u.lessons.flatMap((l, j) => (j === li ? [] : parse(l.sentences, lang)))
  const say = (i: number, pool: number[]) =>
    mc(`¿Cómo se dice «${w[i].es}»?`, rotate(pool.map((k) => w[k].t), li + i), w[i].t, { speak: w[i].t, alt: altOf(w[i].t) })
  const mean = (i: number, pool: number[]) =>
    mc(`¿Qué significa «${w[i].t}»?`, rotate(pool.map((k) => w[k].es), li + i + 1), w[i].es, { display: w[i].t, speak: w[i].t, alt: altOf(w[i].es) })
  const answer = tokens(s[0].t)
  const extra = tokens(s[1].t).filter((t) => !answer.some((a) => a.toLowerCase() === t.toLowerCase()))
  const distractors = [...new Set(extra)].slice(0, 2)
  const sentenceOptions = rotate([s[1].es, ...[li, li + 2, li + 4].map((k) => otherSentences[k % otherSentences.length].es)], li)
  return [
    say(0, [0, 1, 2, 3]),
    mean(1, [1, 2, 3, 4]),
    say(2, [2, 3, 4, 5]),
    ord('Traduce esta frase', s[0].es, answer, distractors.length ? distractors : [w[5].t.split(' ').pop()!]),
    mc('¿Qué significa?', [...new Set(sentenceOptions)], s[1].es, { display: s[1].t, speak: s[1].t }),
    mean(4, [4, 5, 0, 1]),
    match([0, 2, 3, 5].map((k): [string, string] => [w[k].t, w[k].es])),
  ]
}

function build(list: VocabUnit[], lang: Lang): Unit[] {
  return list.map((u) => ({
    ...unit(lang, u.level, u.title, u.subtitle, u.lessons.map((l, li) => ({ title: l.title, emoji: l.emoji, exercises: lessonExercises(u, li, lang) })), u.key),
    stage: u.stage,
  }))
}

// Pistas al tocar las palabras nuevas (solo las de una palabra; no pisa las que ya existían)
for (const lang of ['de', 'en'] as const) {
  const entries: Record<string, string> = {}
  for (const u of [...S1B, ...S1I, ...S2, ...S3])
    for (const l of u.lessons)
      for (const { es, t } of parse(l.words, lang)) {
        const bare = t.replace(ARTICLES, '')
        if (!/\s/.test(bare)) entries[glossaryKey(bare)] = es
      }
  addGlossary(lang, entries)
}

export const deStage1Beginner = build(S1B, 'de')
export const deStage1Intermediate = build(S1I, 'de')
export const deStage2 = build(S2, 'de')
export const deStage3 = build(S3, 'de')
export const enStage1Beginner = build(S1B, 'en')
export const enStage1Intermediate = build(S1I, 'en')
export const enStage2 = build(S2, 'en')
export const enStage3 = build(S3, 'en')

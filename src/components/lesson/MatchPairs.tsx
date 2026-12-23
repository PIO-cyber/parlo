import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useSpeak } from '../../hooks/useSpeak'
import { shuffle } from '../../lib/matching'
import { sounds } from '../../lib/sounds'
import type { Exercise } from '../../types'

type Match = Extract<Exercise, { kind: 'match' }>

interface Props {
  exercise: Match
  lang: string
  /** Pareja equivocada (cuesta una vida) */
  onMistake: () => void
  /** Todas las parejas encontradas */
  onDone: () => void
}

type Side = 'left' | 'right'

/** Dos columnas desordenadas: toca una palabra de cada lado; si coinciden, se apagan. */
export function MatchPairs({ exercise, lang, onMistake, onDone }: Props) {
  const left = useMemo(() => shuffle(exercise.pairs.map((p, i) => ({ text: p[0], pair: i }))), [exercise])
  const right = useMemo(() => shuffle(exercise.pairs.map((p, i) => ({ text: p[1], pair: i }))), [exercise])
  const [sel, setSel] = useState<{ side: Side; pair: number } | null>(null)
  const [matched, setMatched] = useState<number[]>([])
  const [wrong, setWrong] = useState<{ left: number; right: number } | null>(null)
  const { speak } = useSpeak()

  const tap = (side: Side, pair: number, text: string) => {
    if (matched.includes(pair) || wrong) return
    if (side === 'left') speak(text, lang)
    if (!sel || sel.side === side) {
      sounds.click()
      setSel({ side, pair })
      return
    }
    const l = side === 'left' ? pair : sel.pair
    const r = side === 'right' ? pair : sel.pair
    setSel(null)
    if (l === r) {
      sounds.correct()
      const next = [...matched, l]
      setMatched(next)
      if (next.length === exercise.pairs.length) window.setTimeout(onDone, 350)
    } else {
      setWrong({ left: l, right: r })
      onMistake()
      window.setTimeout(() => setWrong(null), 600)
    }
  }

  const style = (side: Side, pair: number) => {
    if (matched.includes(pair)) return 'border-[#E5E5E5] bg-[#F7F7F7] text-[#AFAFAF]'
    if (wrong && wrong[side] === pair) return 'border-[#FF4B4B] bg-[#FFDFE0] text-[#EA2B2B]'
    if (sel && sel.side === side && sel.pair === pair) return 'border-[#84D8FF] bg-[#DDF4FF] text-[#1899D6]'
    return 'border-[#E5E5E5] text-[#4B4B4B] hover:bg-[#F7F7F7]'
  }

  const column = (side: Side, items: { text: string; pair: number }[]) => (
    <div className="grid gap-3">
      {items.map((it) => (
        <motion.button
          key={it.pair}
          animate={wrong && wrong[side] === it.pair ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => tap(side, it.pair, it.text)}
          disabled={matched.includes(it.pair)}
          aria-pressed={sel?.side === side && sel.pair === it.pair}
          className={`min-h-14 rounded-2xl border-2 border-b-4 px-3 py-2 text-lg font-extrabold transition-colors ${style(side, it.pair)}`}
        >
          {it.text}
        </motion.button>
      ))}
    </div>
  )

  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">{exercise.prompt}</h2>
      <div className="grid grid-cols-2 gap-4">
        {column('left', left)}
        {column('right', right)}
      </div>
      <p className="mt-4 text-center text-sm font-bold text-[#6B6B6B]" role="status">
        {matched.length}/{exercise.pairs.length} parejas
      </p>
    </div>
  )
}

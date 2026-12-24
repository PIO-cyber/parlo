import { LayoutGroup, motion } from 'framer-motion'
import { useContext, useMemo, useState } from 'react'
import { glossaryKey, lookup } from '../../data/glossary'
import { NewWords } from '../../lib/hints'
import { normalize, shuffle } from '../../lib/matching'
import { useProgress } from '../../store/useProgress'
import { sounds } from '../../lib/sounds'
import type { Exercise } from '../../types'
import { Avatar } from '../wardrobe/Avatar'
import { HintText } from './HintText'

type Order = Extract<Exercise, { kind: 'order' }>

interface Props {
  exercise: Order
  disabled: boolean
  onChange: (tokens: string[]) => void
}

interface Token {
  id: number
  text: string
}

const SKIP = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'al', 'y', 'o', 'a', 'en', 'to', 'the'])

/**
 * Frase a traducir con las palabras nuevas en morado, como en Duolingo: la palabra en español
 * cuya traducción es una ficha nueva se marca y, al tocarla, enseña esa palabra.
 */
function SentenceWithNew({ text, answer }: { text: string; answer: string[] }) {
  const { progress } = useProgress()
  const newWords = useContext(NewWords)
  const [open, setOpen] = useState<number | null>(null)
  // palabra en español (normalizada) → ficha nueva que la traduce
  const map = useMemo(() => {
    const m = new Map<string, string>()
    for (const t of answer) {
      if (!newWords.has(glossaryKey(t))) continue
      const meaning = lookup(progress.course, t)
      if (!meaning) continue
      for (const w of normalize(meaning).split(' ')) if (w.length > 1 && !SKIP.has(w) && !m.has(w)) m.set(w, t)
    }
    return m
  }, [answer, newWords, progress.course])

  if (map.size === 0) return <HintText text={text} />
  return (
    <span>
      {text.split(/(\s+)/).map((part, i) => {
        const tile = map.get(normalize(part))
        if (!tile) return <span key={i}>{part}</span>
        return (
          <span key={i} className="relative inline-block">
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-label={`${part}, palabra nueva, ver traducción`}
              aria-expanded={open === i}
              className="rounded bg-[#F6E8FF] px-0.5 font-extrabold text-[#A560E8] underline decoration-[#CE82FF] decoration-2 underline-offset-4"
            >
              {part}
            </button>
            {open === i && (
              <span role="tooltip" className="absolute left-1/2 top-full z-20 mt-2 block w-max max-w-[220px] -translate-x-1/2 rounded-2xl border-2 border-[#CE82FF] bg-white px-3 py-2 text-base font-bold text-[#4B4B4B] shadow-lg">
                <span className="mb-0.5 block text-xs font-extrabold uppercase text-[#A560E8]">✨ Palabra nueva</span>
                {tile}
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

export function WordOrder({ exercise, disabled, onChange }: Props) {
  const bank = useMemo<Token[]>(
    () => shuffle([...exercise.answer, ...exercise.distractors]).map((text, id) => ({ id, text })),
    [exercise],
  )
  const [picked, setPicked] = useState<number[]>([])

  const update = (next: number[]) => {
    sounds.click()
    setPicked(next)
    onChange(next.map((id) => bank[id].text))
  }

  const mono = exercise.code ? 'font-mono' : ''

  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">
        <HintText text={exercise.prompt} quotedOnly />
      </h2>

      <div className="mb-4 flex items-end gap-3">
        <Avatar size={84} />
        <div className="relative mb-6 rounded-2xl border-2 border-[#E5E5E5] px-4 py-3 text-lg font-bold text-[#4B4B4B]">
          {exercise.code ? <span className="text-[#1899D6]">🧑‍💻 <HintText text={exercise.display} /></span> : <SentenceWithNew text={exercise.display} answer={exercise.answer} />}
          <span className="absolute -left-[9px] bottom-4 h-4 w-4 rotate-45 border-b-2 border-l-2 border-[#E5E5E5] bg-white" />
        </div>
      </div>

      <LayoutGroup>
        <div className="mb-8 flex min-h-[116px] flex-wrap content-start gap-2 border-y-2 border-[#E5E5E5] py-3">
          {picked.map((id) => (
            <motion.button
              layoutId={`tok-${id}`}
              key={id}
              disabled={disabled}
              onClick={() => update(picked.filter((p) => p !== id))}
              className={`rounded-xl border-2 border-b-4 border-[#E5E5E5] bg-white px-3 py-2 text-lg font-bold text-[#4B4B4B] ${mono}`}
            >
              {bank[id].text}
            </motion.button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {bank.map((tok) => {
            const used = picked.includes(tok.id)
            return (
              <div key={tok.id} className="relative">
                {/* hueco que queda cuando la ficha se mueve arriba */}
                <span className={`invisible block rounded-xl border-2 border-b-4 px-3 py-2 text-lg font-bold ${mono}`}>{tok.text}</span>
                <span className={`absolute inset-0 rounded-xl bg-[#E5E5E5] ${used ? '' : 'hidden'}`} />
                {!used && (
                  <motion.button
                    layoutId={`tok-${tok.id}`}
                    disabled={disabled}
                    onClick={() => update([...picked, tok.id])}
                    className={`absolute inset-0 rounded-xl border-2 border-b-4 border-[#E5E5E5] bg-white px-3 py-2 text-lg font-bold text-[#4B4B4B] hover:bg-[#F7F7F7] ${mono}`}
                  >
                    {tok.text}
                  </motion.button>
                )}
              </div>
            )
          })}
        </div>
      </LayoutGroup>
    </div>
  )
}

import { LayoutGroup, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { shuffle } from '../../lib/matching'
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
          {exercise.code ? <span className="text-[#1899D6]">🧑‍💻 <HintText text={exercise.display} /></span> : exercise.display}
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

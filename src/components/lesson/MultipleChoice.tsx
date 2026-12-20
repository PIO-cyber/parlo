import { Volume2 } from 'lucide-react'
import { useMemo } from 'react'
import { useSpeak } from '../../hooks/useSpeak'
import { shuffle } from '../../lib/matching'
import { sounds } from '../../lib/sounds'
import type { Exercise } from '../../types'
import { CodeBlock } from './CodeBlock'

type Choice = Extract<Exercise, { kind: 'choice' }>

interface Props {
  exercise: Choice
  lang: string
  selected: string | null
  disabled: boolean
  onSelect: (option: string) => void
}

export function MultipleChoice({ exercise, lang, selected, disabled, onSelect }: Props) {
  const options = useMemo(() => shuffle(exercise.options), [exercise])
  const { speak } = useSpeak()

  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">{exercise.prompt}</h2>

      {exercise.display && exercise.code && <CodeBlock code={exercise.display} />}

      {(exercise.speak || (exercise.display && !exercise.code)) && (
        <div className="mb-6 flex items-center gap-3">
          {exercise.speak && (
            <button
              onClick={() => speak(exercise.speak!, lang)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] text-white active:translate-y-1 active:border-b-0"
              aria-label="Escuchar"
            >
              <Volume2 size={24} strokeWidth={2.5} />
            </button>
          )}
          {exercise.display && !exercise.code && (
            <span className="rounded-2xl border-2 border-[#E5E5E5] px-4 py-2 text-xl font-extrabold text-[#4B4B4B]">
              {exercise.display}
            </span>
          )}
        </div>
      )}

      <div className="grid gap-3">
        {options.map((opt, i) => {
          const active = selected === opt
          return (
            <button
              key={opt}
              disabled={disabled}
              onClick={() => {
                sounds.click()
                onSelect(opt)
              }}
              className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left text-lg font-bold transition-colors ${
                active ? 'border-[#84D8FF] bg-[#DDF4FF] text-[#1899D6]' : 'border-[#E5E5E5] text-[#4B4B4B] hover:bg-[#F7F7F7]'
              } ${exercise.code ? 'font-mono' : ''}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 text-sm ${
                  active ? 'border-[#84D8FF] text-[#1899D6]' : 'border-[#E5E5E5] text-[#AFAFAF]'
                }`}
              >
                {i + 1}
              </span>
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useSpeak } from '../../hooks/useSpeak'
import { shuffle } from '../../lib/matching'
import { sounds } from '../../lib/sounds'
import type { Exercise } from '../../types'
import { CodeBlock } from './CodeBlock'
import { HintText } from './HintText'

type Choice = Extract<Exercise, { kind: 'choice' }>

interface Props {
  exercise: Choice
  lang: string
  selected: string | null
  /** Resultado tras comprobar: pinta la correcta en verde y la elegida en rojo */
  status: 'idle' | 'correct' | 'wrong'
  onSelect: (option: string) => void
}

const STYLE = {
  idle: 'border-[#E5E5E5] text-[#4B4B4B] hover:bg-[#F7F7F7]',
  selected: 'border-[#84D8FF] bg-[#DDF4FF] text-[#1899D6]',
  right: 'border-[#58CC02] bg-[#D7FFB8] text-[#58A700]',
  wrong: 'border-[#FF4B4B] bg-[#FFDFE0] text-[#EA2B2B]',
  faded: 'border-[#E5E5E5] text-[#4B4B4B] opacity-50',
}
const BADGE = {
  idle: 'border-[#E5E5E5] text-[#6B6B6B]',
  selected: 'border-[#84D8FF] text-[#1899D6]',
  right: 'border-[#58CC02] text-[#58A700]',
  wrong: 'border-[#FF4B4B] text-[#EA2B2B]',
  faded: 'border-[#E5E5E5] text-[#6B6B6B]',
}

export function MultipleChoice({ exercise, lang, selected, status, onSelect }: Props) {
  const options = useMemo(() => shuffle(exercise.options), [exercise])
  const { speak } = useSpeak()
  const disabled = status !== 'idle'
  // Si el audio es la respuesta, se oye solo después de comprobar (en el panel de resultado)
  const speakText = exercise.speak && exercise.speak !== exercise.answer ? exercise.speak : undefined

  // Escuchar y elegir: suena solo al empezar
  useEffect(() => {
    if (exercise.listen && exercise.speak) speak(exercise.speak, lang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise])

  // Atajos de teclado: 1, 2, 3, 4 eligen la opción con ese número
  useEffect(() => {
    if (disabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if ((e.target as HTMLElement | null)?.tagName === 'INPUT') return
      const n = Number(e.key)
      if (Number.isInteger(n) && n >= 1 && n <= options.length) {
        e.preventDefault()
        sounds.click()
        onSelect(options[n - 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [disabled, options, onSelect])

  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">
        <HintText text={exercise.prompt} quotedOnly />
      </h2>

      {exercise.listen && exercise.speak && (
        <div className="mb-6 flex justify-center gap-3">
          <button
            onClick={() => speak(exercise.speak!, lang)}
            className="flex h-24 w-24 items-center justify-center rounded-3xl border-b-[6px] border-[#1899D6] bg-[#1CB0F6] text-white active:translate-y-1 active:border-b-0"
            aria-label="Escuchar otra vez"
          >
            <Volume2 size={44} strokeWidth={2.5} />
          </button>
          <button
            onClick={() => speak(exercise.speak!, lang, 0.6)}
            className="flex h-24 w-16 items-center justify-center rounded-3xl border-2 border-b-[6px] border-[#E5E5E5] text-3xl active:translate-y-1"
            aria-label="Escuchar despacio"
          >
            🐢
          </button>
        </div>
      )}

      {exercise.display && exercise.code && <CodeBlock code={exercise.display} />}

      {(speakText || (exercise.display && !exercise.code)) && (
        <div className="mb-6 flex items-center gap-3">
          {speakText && (
            <button
              onClick={() => speak(speakText, lang)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] text-white active:translate-y-1 active:border-b-0"
              aria-label="Escuchar"
            >
              <Volume2 size={24} strokeWidth={2.5} />
            </button>
          )}
          {exercise.display && !exercise.code && (
            <span className="rounded-2xl border-2 border-[#E5E5E5] px-4 py-2 text-xl font-extrabold text-[#4B4B4B]">
              <HintText text={exercise.display} />
            </span>
          )}
        </div>
      )}

      <div className="grid gap-3">
        {options.map((opt, i) => {
          const look: keyof typeof STYLE = disabled
            ? opt === exercise.answer
              ? 'right'
              : opt === selected
                ? 'wrong'
                : 'faded'
            : selected === opt
              ? 'selected'
              : 'idle'
          return (
            <motion.button
              key={opt}
              initial={{ opacity: 0, y: 10 }}
              animate={look === 'wrong' ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] } : look === 'right' && disabled ? { opacity: 1, y: 0, scale: [1, 1.04, 1] } : { opacity: 1, y: 0 }}
              transition={{ delay: disabled ? 0 : i * 0.05, duration: 0.35 }}
              whileTap={disabled ? undefined : { scale: 0.97 }}
              disabled={disabled}
              onClick={() => {
                sounds.click()
                onSelect(opt)
              }}
              aria-keyshortcuts={String(i + 1)}
              className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left text-lg font-bold transition-colors ${STYLE[look]} ${
                exercise.code ? 'font-mono' : ''
              }`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 text-sm ${BADGE[look]}`}>
                {i + 1}
              </span>
              {opt}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { Lightbulb, Mic, Square, Volume2, Wand2 } from 'lucide-react'
import { useState } from 'react'
import { useSpeak } from '../../hooks/useSpeak'
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition'
import { DEV_MODE } from '../../lib/devMode'
import type { Exercise } from '../../types'

type Voice = Extract<Exercise, { kind: 'voice' }>

interface Props {
  exercise: Voice
  lang: string
  instruction: string
  disabled: boolean
  onChange: (alternatives: string[]) => void
  onSkip: () => void
}

/** Tarjeta oral SIN opciones: solo el concepto; el usuario tiene que decir la respuesta. */
export function VoiceFlashcard({ exercise, lang, instruction, disabled, onChange, onSkip }: Props) {
  const [heard, setHeard] = useState<string | null>(null)
  const [showHint, setShowHint] = useState(false)
  const { speak } = useSpeak()
  const rec = useSpeechRecognition(lang, (alts) => {
    setHeard(alts[0] ?? '')
    onChange(alts)
  })

  const simulate = () => {
    setHeard(`${exercise.answers[0]} (simulado)`)
    onChange([exercise.answers[0]])
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="mb-1 self-start text-2xl font-extrabold text-[#4B4B4B]">{exercise.prompt || instruction}</h2>
      <p className="mb-5 self-start text-sm font-bold text-[#6B6B6B]">Tarjeta oral · sin opciones · ¡habla!</p>

      <motion.div
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 16 }}
        className="mb-6 flex w-full max-w-sm flex-col items-center rounded-3xl border-2 border-b-[6px] border-[#E5E5E5] bg-gradient-to-b from-white to-[#F7F7F7] px-6 py-8"
      >
        <span className="mb-3 text-7xl"><Sticker e={exercise.emoji} size={84} /></span>
        <p className="text-center text-2xl font-extrabold text-[#4B4B4B]">{exercise.concept}</p>
        {showHint && (
          <button
            onClick={() => speak(exercise.hint.replace(/\(.*\)/, ''), lang)}
            className="mt-3 flex items-center gap-2 rounded-xl bg-[#FFF5D6] px-3 py-1.5 font-extrabold text-[#CC9A00]"
          >
            <Volume2 size={18} /> {exercise.hint}
          </button>
        )}
      </motion.div>

      <div className="relative mb-3">
        {rec.listening && (
          <motion.span
            className="absolute inset-0 rounded-full bg-[#1CB0F6]"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          />
        )}
        <button
          disabled={disabled}
          onClick={() => (rec.listening ? rec.stop() : rec.start())}
          className={`relative flex h-24 w-24 items-center justify-center rounded-full border-b-[6px] text-white transition-transform active:translate-y-1 active:border-b-2 ${
            rec.listening ? 'border-[#EA2B2B] bg-[#FF4B4B]' : 'border-[#1899D6] bg-[#1CB0F6]'
          } disabled:opacity-50`}
          aria-label={rec.listening ? 'Detener' : 'Hablar'}
        >
          {rec.listening ? <Square size={34} fill="white" /> : <Mic size={42} strokeWidth={2.5} />}
        </button>
      </div>

      <p className="mb-2 min-h-[28px] text-center text-lg font-bold text-[#4B4B4B]">
        {rec.listening ? (rec.interim || 'Escuchando…') : heard ? <>Escuché: «{heard}»</> : 'Pulsa el micrófono y habla'}
      </p>
      {(rec.error || !rec.supported) && (
        <p className="mb-2 max-w-sm text-center text-sm font-bold text-[#FF4B4B]">
          {rec.error ?? 'Tu navegador no reconoce la voz (prueba Chrome o Edge). Pulsa «No puedo hablar ahora» para seguir.'}
        </p>
      )}

      {!disabled && (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setShowHint(true)}
            className="flex items-center gap-1.5 rounded-xl border-2 border-[#E5E5E5] px-3 py-2 text-sm font-extrabold text-[#6B6B6B] hover:bg-[#F7F7F7]"
          >
            <Lightbulb size={16} /> Ver pista
          </button>
          {DEV_MODE && (
          <button
            onClick={simulate}
            className="flex items-center gap-1.5 rounded-xl border-2 border-dashed border-[#CE82FF] px-3 py-2 text-sm font-extrabold text-[#A568CC] hover:bg-[#F8EEFF]"
          >
            <Wand2 size={16} /> Simular voz correcta
          </button>
          )}
          <button onClick={onSkip} className="rounded-xl px-3 py-2 text-sm font-extrabold uppercase text-[#6B6B6B] hover:text-[#6B6B6B]">
            No puedo hablar ahora
          </button>
        </div>
      )}
    </div>
  )
}

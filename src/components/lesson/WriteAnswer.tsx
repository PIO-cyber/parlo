import { Volume2 } from 'lucide-react'
import { useEffect } from 'react'
import { useSpeak } from '../../hooks/useSpeak'
import type { Exercise } from '../../types'
import { HintText } from './HintText'

type Write = Extract<Exercise, { kind: 'write' }>

/** Escribir la respuesta: hace recordar la palabra en vez de reconocerla entre 4 opciones. */
export function WriteAnswer({ exercise, value, disabled, onChange, lang = 'es-ES' }: { exercise: Write; value: string; disabled: boolean; onChange: (text: string) => void; lang?: string }) {
  const { speak } = useSpeak()
  // Dictado: suena solo al empezar
  useEffect(() => {
    if (exercise.speak) speak(exercise.speak, lang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise])
  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">
        <HintText text={exercise.prompt} quotedOnly />
      </h2>
      {exercise.speak && (
        <div className="mb-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => speak(exercise.speak!, lang)}
            className="flex h-24 w-24 items-center justify-center rounded-3xl border-b-[6px] border-[#1899D6] bg-[#1CB0F6] text-white active:translate-y-1 active:border-b-0"
            aria-label="Escuchar otra vez"
          >
            <Volume2 size={44} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => speak(exercise.speak!, lang, 0.6)}
            className="flex h-24 w-16 items-center justify-center rounded-3xl border-2 border-b-[6px] border-[#E5E5E5] text-3xl active:translate-y-1"
            aria-label="Escuchar despacio"
          >
            🐢
          </button>
        </div>
      )}
      {exercise.display && (
        <p className="mb-5 inline-block rounded-2xl border-2 border-[#E5E5E5] px-4 py-2 text-xl font-extrabold text-[#4B4B4B]">
          <HintText text={exercise.display} />
        </p>
      )}
      <textarea
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        autoFocus
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        placeholder="Escribe aquí…"
        aria-label="Tu respuesta"
        className="w-full resize-none rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] p-4 text-xl font-bold text-[#4B4B4B] focus:border-[#84D8FF] focus:outline-none disabled:opacity-70"
      />
      <p className="mt-2 text-sm font-bold text-[#6B6B6B]">No importan las mayúsculas, las tildes ni los signos.</p>
    </div>
  )
}

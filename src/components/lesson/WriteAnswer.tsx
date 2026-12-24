import type { Exercise } from '../../types'
import { HintText } from './HintText'

type Write = Extract<Exercise, { kind: 'write' }>

/** Escribir la respuesta: hace recordar la palabra en vez de reconocerla entre 4 opciones. */
export function WriteAnswer({ exercise, value, disabled, onChange }: { exercise: Write; value: string; disabled: boolean; onChange: (text: string) => void }) {
  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">
        <HintText text={exercise.prompt} quotedOnly />
      </h2>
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

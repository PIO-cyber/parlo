import { motion } from 'framer-motion'
import { CheckCircle2, Volume2, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSpeak } from '../../hooks/useSpeak'
import { Button3D } from '../ui/Button3D'
import { HintText } from './HintText'

const PRAISE = ['¡Excelente!', '¡Genial!', '¡Muy bien!', '¡Perfecto!', '¡Increíble!']

interface Props {
  status: 'correct' | 'wrong'
  correctText: string
  /** Por qué la respuesta correcta es esa (solo se muestra al fallar) */
  explanation?: string
  onContinue: () => void
  /** Pronunciación de la respuesta: se reproduce al aparecer el panel */
  speak?: { text: string; lang: string }
  /** Aviso al acertar (p. ej. «Ojo con la escritura») */
  note?: string
}

export function FeedbackPanel({ status, correctText, explanation, onContinue, speak: say, note }: Props) {
  const { speak } = useSpeak()
  useEffect(() => {
    if (say) speak(say.text, say.lang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const ok = status === 'correct'
  const [praise] = useState(() => PRAISE[Math.floor(Math.random() * PRAISE.length)])
  const title = ok ? praise : 'Respuesta correcta:'
  return (
    <motion.div
      initial={{ y: 120 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 22, stiffness: 260 }}
      className={`border-t-2 ${ok ? 'border-transparent bg-[#D7FFB8]' : 'border-transparent bg-[#FFDFE0]'}`}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3" role="status">
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white ${ok ? 'text-[#58CC02]' : 'text-[#FF4B4B]'}`}>
            {ok ? <CheckCircle2 size={38} strokeWidth={3} /> : <XCircle size={38} strokeWidth={3} />}
          </div>
          <div>
            <p className={`flex items-center gap-2 text-2xl font-extrabold ${ok ? 'text-[#58A700]' : 'text-[#EA2B2B]'}`}>
              {title}
              {say && (
                <button
                  onClick={() => speak(say.text, say.lang)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white ${ok ? 'text-[#58A700]' : 'text-[#EA2B2B]'}`}
                  aria-label={`Escuchar «${say.text}»`}
                  title="Escuchar"
                >
                  <Volume2 size={20} strokeWidth={2.5} />
                </button>
              )}
            </p>
            {ok && note && <p className="font-bold text-[#58A700]">{note}</p>}
            {!ok && (
              <p className="font-bold text-[#EA2B2B]">
                <HintText text={correctText} />
              </p>
            )}
            {!ok && explanation && (
              <p className="mt-1 text-sm font-bold text-[#B5262B]">
                <span className="font-extrabold">¿Por qué? </span>
                {explanation}
              </p>
            )}
          </div>
        </div>
        <Button3D variant={ok ? 'primary' : 'danger'} onClick={onContinue} className="sm:min-w-[160px]" autoFocus>
          Continuar
        </Button3D>
      </div>
    </motion.div>
  )
}

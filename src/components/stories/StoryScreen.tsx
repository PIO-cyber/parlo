import { AnimatePresence, motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { Volume2, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Story } from '../../data/stories'
import { useSpeak } from '../../hooks/useSpeak'
import { shuffle } from '../../lib/matching'
import { sounds } from '../../lib/sounds'
import { useProgress } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'
import { ProgressBar } from '../ui/ProgressBar'

/** Una historia corta: las líneas salen una a una y entre medias hay preguntas. Sin gastar fuerza. */
export function StoryScreen({ story, lang, onExit }: { story: Story; lang: string; onExit: () => void }) {
  const { finishStory } = useProgress()
  const { speak } = useSpeak()
  const [shown, setShown] = useState(1)
  const [picked, setPicked] = useState<string | null>(null)
  const [showEs, setShowEs] = useState<number | null>(null)
  const [right, setRight] = useState(0)
  const [xp, setXp] = useState<number | null>(null)
  const end = useRef<HTMLDivElement>(null)

  const step = story.steps[shown - 1]
  const questions = story.steps.filter((s) => s.type === 'q').length
  const options = useMemo(() => (step.type === 'q' ? shuffle(step.options) : []), [step])
  const atEnd = shown >= story.steps.length

  // Cada línea nueva se lee en voz alta
  useEffect(() => {
    if (step.type === 'line') speak(step.text, lang)
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown])

  const next = () => {
    if (step.type === 'q' && !picked) return
    if (atEnd) {
      setXp(finishStory(story.id))
      sounds.fanfare()
      return
    }
    setPicked(null)
    setShown((n) => n + 1)
  }

  const pick = (o: string) => {
    if (picked || step.type !== 'q') return
    setPicked(o)
    if (o === step.answer) {
      sounds.correct()
      setRight((n) => n + 1)
    } else sounds.wrong()
  }

  if (xp !== null)
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white p-6 text-center">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} aria-hidden>
          <Sticker e={story.emoji} size={96} />
        </motion.span>
        <h2 className="text-3xl font-extrabold text-[#58CC02]">¡Historia terminada!</h2>
        <p className="text-lg font-bold text-[#4B4B4B]">
          Entendiste {right} de {questions} preguntas
        </p>
        <p className="rounded-2xl bg-[#FFF5D6] px-4 py-2 text-xl font-extrabold text-[#A07800]">+{xp} XP</p>
        <Button3D size="lg" onClick={onExit}>
          Continuar
        </Button3D>
      </div>
    )

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-4 pt-4">
        <button onClick={onExit} aria-label="Salir de la historia" className="text-[#AFAFAF] hover:text-[#6B6B6B]">
          <X size={28} strokeWidth={3} />
        </button>
        <ProgressBar value={shown / story.steps.length} />
      </div>

      <div className="mx-auto w-full max-w-xl flex-1 overflow-y-auto px-4 py-6">
        <h1 className="mb-6 text-center text-2xl font-extrabold text-[#4B4B4B]">
          <Sticker e={story.emoji} size={30} /> {story.title}
        </h1>
        <div className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {story.steps.slice(0, shown).map((s, i) =>
              s.type === 'line' ? (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3">
                  <span className="text-3xl" aria-hidden>
                    <Sticker e={s.emoji} size={36} />
                  </span>
                  <div className="flex-1 rounded-2xl border-2 border-[#E5E5E5] px-4 py-2">
                    <p className="text-xs font-extrabold text-[#6B6B6B]">{s.who}</p>
                    <button className="text-left text-lg font-bold text-[#4B4B4B] underline decoration-[#CE82FF] decoration-dotted underline-offset-4" onClick={() => setShowEs(showEs === i ? null : i)}>
                      {s.text}
                    </button>
                    {showEs === i && <p className="mt-1 text-sm font-bold text-[#CE82FF]">{s.es}</p>}
                  </div>
                  <button onClick={() => speak(s.text, lang)} aria-label="Escuchar" className="mt-3 text-[#1CB0F6]">
                    <Volume2 size={24} />
                  </button>
                </motion.div>
              ) : i === shown - 1 ? (
                <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-2 rounded-3xl bg-[#F7F7F7] p-4">
                  <p className="mb-3 font-extrabold text-[#4B4B4B]">❓ {s.prompt}</p>
                  <div className="grid gap-2">
                    {options.map((o) => {
                      const look = !picked
                        ? 'border-[#E5E5E5] bg-white text-[#4B4B4B]'
                        : o === s.answer
                          ? 'border-[#58CC02] bg-[#D7FFB8] text-[#58A700]'
                          : o === picked
                            ? 'border-[#FF4B4B] bg-[#FFDFE0] text-[#EA2B2B]'
                            : 'border-[#E5E5E5] bg-white text-[#4B4B4B] opacity-50'
                      return (
                        <button key={o} disabled={!!picked} onClick={() => pick(o)} className={`rounded-2xl border-2 border-b-4 px-4 py-3 text-left font-bold ${look}`}>
                          {o}
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              ) : null,
            )}
          </AnimatePresence>
          <div ref={end} />
        </div>
        <p className="mt-4 text-center text-xs font-bold text-[#6B6B6B]">Toca una frase para ver la traducción.</p>
      </div>

      <div className="border-t-2 border-[#E5E5E5] p-4">
        <div className="mx-auto max-w-xl">
          <Button3D full size="lg" disabled={step.type === 'q' && !picked} onClick={next}>
            {atEnd ? 'Terminar' : 'Continuar'}
          </Button3D>
        </div>
      </div>
    </div>
  )
}

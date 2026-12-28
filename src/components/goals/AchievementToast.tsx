import { AnimatePresence, motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { useEffect } from 'react'
import { sounds } from '../../lib/sounds'
import { useProgress } from '../../store/useProgress'

/** Aviso flotante cuando se desbloquea un logro (uno detrás de otro). */
export function AchievementToast({ onOpen, paused = false }: { onOpen: () => void; paused?: boolean }) {
  const { newAchievements, dismissAchievement } = useProgress()
  const a = paused ? undefined : newAchievements[0]

  useEffect(() => {
    if (!a) return
    sounds.piece()
    const t = window.setTimeout(dismissAchievement, 4000)
    return () => window.clearTimeout(t)
  }, [a, dismissAchievement])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-[90] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence mode="wait">
        {a && (
          <motion.button
            key={a.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            onClick={() => {
              dismissAchievement()
              onOpen()
            }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border-2 border-b-4 border-[#E5A500] bg-[#FFF5D6] px-4 py-3 text-left shadow-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFC800] text-2xl" aria-hidden>
              <Sticker e={a.emoji} size={30} />
            </span>
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wide text-[#A07800]">¡Logro desbloqueado!</span>
              <span className="block font-extrabold text-[#4B4B4B]">
                {a.title} · +{a.gems} 💎
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

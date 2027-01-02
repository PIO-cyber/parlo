import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { ALL_TILES, SEASON, seasonDaysLeft } from '../../data/outfits'
import { useProgress } from '../../store/useProgress'
import { ProgressBar } from '../ui/ProgressBar'

/** Banner del evento de temporada en la pestaña Aprender. */
export function SeasonBanner({ onOpen }: { onOpen: () => void }) {
  const { progress } = useProgress()
  const days = seasonDaysLeft()
  if (days <= 0) return null
  const owned = ALL_TILES.filter((t) => progress.pieces.includes(t.id)).length
  const total = ALL_TILES.length

  return (
    <motion.button
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onOpen}
      className="mb-6 flex w-full items-center gap-4 rounded-3xl border-2 border-b-4 border-[#CE82FF] bg-[#F8EEFF] p-4 text-left"
    >
      <span className="text-4xl" aria-hidden>
        ⛏️
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-extrabold uppercase tracking-wide text-[#8A3FC0]">
          Evento · {days === 1 ? 'queda 1 día' : `quedan ${days} días`}
        </span>
        <span className="block text-lg font-extrabold text-[#4B4B4B]">{SEASON.short}</span>
        <span className="mb-1.5 block text-sm font-bold text-[#6B6B6B]">
          {owned >= total ? '¡Completaste todos los rompecabezas!' : `Arma rompecabezas para ganar trajes · ${owned}/${total} piezas`}
        </span>
        <ProgressBar value={owned / total} color="#CE82FF" height={10} />
      </span>
      <ChevronRight className="shrink-0 text-[#A568CC]" strokeWidth={3} />
    </motion.button>
  )
}

import { motion } from 'framer-motion'
import { Check, Flame } from 'lucide-react'
import { REPAIR_TARGET, useProgress } from '../../store/useProgress'

export function StreakRepairBanner() {
  const { progress } = useProgress()
  if (!progress.repair.active) return null
  const { progress: done } = progress.repair

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="relative mb-6 overflow-hidden rounded-3xl border-b-4 border-[#B65CE0] bg-gradient-to-br from-[#FF9600] via-[#FF5E7E] to-[#CE82FF] p-5 text-white"
    >
      <motion.div
        className="absolute -right-4 -top-4 opacity-25"
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Flame size={120} fill="white" />
      </motion.div>
      <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Evento especial</p>
      <h3 className="mt-1 text-xl font-extrabold">🚑 Rescate de racha</h3>
      <p className="mt-1 max-w-[85%] font-bold opacity-95">
        Recupera tu racha de <span className="font-black">
          {progress.lostStreak} {progress.lostStreak === 1 ? 'día' : 'días'}
        </span> completando {REPAIR_TARGET}{' '}
        lecciones seguidas sin quedarte sin fuerza.
      </p>
      <div className="mt-4 flex items-center gap-3">
        {Array.from({ length: REPAIR_TARGET }).map((_, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ scale: i < done ? [1.3, 1] : 1 }}
            className={`flex h-11 w-11 items-center justify-center rounded-full border-4 font-black ${
              i < done ? 'border-white bg-white text-[#FF5E7E]' : 'border-white/60 bg-white/10 text-white/80'
            }`}
          >
            {i < done ? <Check size={22} strokeWidth={4} /> : i + 1}
          </motion.div>
        ))}
        <span className="ml-1 font-extrabold">
          {done}/{REPAIR_TARGET}
        </span>
      </div>
    </motion.div>
  )
}

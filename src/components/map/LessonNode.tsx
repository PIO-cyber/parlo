import { motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { Check, Star } from 'lucide-react'

/** 'pending': aún no hecha, pero abierta (el acceso es libre) */
export type NodeState = 'completed' | 'active' | 'pending'

interface Props {
  state: NodeState
  color: string
  shadow: string
  emoji: string
  title: string
  offset: number
  onClick: () => void
}

export function LessonNode({ state, color, shadow, emoji, title, offset, onClick }: Props) {
  const styles =
    state === 'completed'
      ? { background: '#FFC800', borderColor: '#E5A500', color: 'white' }
      : state === 'active'
        ? { background: color, borderColor: shadow, color: 'white' }
        : { background: '#E5E5E5', borderColor: '#C4C4C4', color: '#4B4B4B' }

  return (
    <motion.div
      className={`relative flex flex-col items-center ${state === 'active' ? 'mt-12' : ''}`}
      style={{ x: offset }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      {state === 'active' && (
        <motion.div
          className="absolute -top-12 z-10 whitespace-nowrap rounded-xl border-2 border-[#E5E5E5] bg-white px-3 py-1.5 text-sm font-extrabold uppercase"
          style={{ color }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          ¡Empezar!
          <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#E5E5E5] bg-white" />
        </motion.div>
      )}

      <div className="relative">
        {state === 'active' && (
          <motion.span
            className="absolute -inset-2 rounded-full border-[5px]"
            style={{ borderColor: color }}
            animate={{ opacity: [0.25, 0.6, 0.25] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ y: 4 }}
          onClick={onClick}
          className="relative flex h-[70px] w-[76px] items-center justify-center rounded-[50%] border-b-[7px] transition-[border] active:border-b-[3px]"
          style={styles}
          aria-label={`${title}: ${state === 'completed' ? 'completada' : state === 'active' ? 'siguiente lección' : 'pendiente'}`}
        >
          {state === 'completed' ? (
            <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
              <Check size={34} strokeWidth={4.5} />
            </motion.span>
          ) : state === 'active' ? (
            <motion.span animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.1, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>
              <Star size={32} fill="white" strokeWidth={2} />
            </motion.span>
          ) : (
            <span className="grayscale-[35%]" aria-hidden>
              <Sticker e={emoji} size={36} />
            </span>
          )}
        </motion.button>
      </div>
      <p className={`mt-2 max-w-[130px] text-center text-xs font-extrabold ${state === 'pending' ? 'text-[#6B6B6B]' : 'text-[#4B4B4B]'}`} aria-hidden>
        {state === 'pending' ? title : `${emoji} ${title}`}
      </p>
    </motion.div>
  )
}

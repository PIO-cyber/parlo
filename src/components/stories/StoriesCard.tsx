import { motion } from 'framer-motion'
import { STORIES } from '../../data/stories'
import { Sticker } from '../ui/Sticker'
import { useProgress } from '../../store/useProgress'

/** Lista de historias del curso (solo alemán e inglés). */
export function StoriesCard({ onOpen }: { onOpen: (id: string) => void }) {
  const { progress } = useProgress()
  if (progress.course !== 'de' && progress.course !== 'en') return null
  const list = STORIES[progress.course]
  const done = progress.storiesDone ?? []
  return (
    <div className="mb-6 rounded-3xl border-2 border-[#E5E5E5] p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-extrabold text-[#4B4B4B]">📖 Historias con Kiko</h2>
        <span className="text-sm font-bold text-[#6B6B6B]">
          {list.filter((s) => done.includes(s.id)).length}/{list.length}
        </span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {list.map((s, i) => (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            key={s.id}
            onClick={() => onOpen(s.id)}
            className="flex w-28 shrink-0 flex-col items-center gap-1 rounded-2xl border-2 border-b-4 border-[#E5E5E5] p-3 active:translate-y-0.5"
          >
            <span className="text-4xl" aria-hidden>
              <Sticker e={s.emoji} size={44} />
            </span>
            <span className="text-center text-xs font-extrabold text-[#4B4B4B]">{s.title}</span>
            {done.includes(s.id) && <span className="text-xs font-extrabold text-[#58CC02]">✓ Leída</span>}
          </motion.button>
        ))}
      </div>
    </div>
  )
}

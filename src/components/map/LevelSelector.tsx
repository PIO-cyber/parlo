import { Unlock } from 'lucide-react'
import { Sticker } from '../ui/Sticker'
import { LEVEL_LABEL } from '../../data/course'
import type { LevelId } from '../../types'

const LEVELS: { id: LevelId; color: string; emoji: string }[] = [
  { id: 'beginner', color: '#58CC02', emoji: '🌱' },
  { id: 'intermediate', color: '#1CB0F6', emoji: '🚀' },
  { id: 'advanced', color: '#CE82FF', emoji: '👑' },
]

export function LevelSelector({ current, levels, onSelect }: { current: LevelId; levels?: LevelId[]; onSelect: (l: LevelId) => void }) {
  const shown = LEVELS.filter((l) => !levels || levels.includes(l.id))
  return (
    <div className="mb-6">
      <div className="grid gap-2 rounded-2xl border-2 border-[#E5E5E5] p-1.5" style={{ gridTemplateColumns: `repeat(${shown.length}, minmax(0, 1fr))` }}>
        {shown.map((l) => {
          const active = l.id === current
          return (
            <button
              key={l.id}
              onClick={() => onSelect(l.id)}
              className="flex flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-sm font-extrabold leading-tight transition-colors"
              style={active ? { backgroundColor: l.color, color: 'white' } : { color: '#4B4B4B' }}
            >
              <Sticker e={l.emoji} size={22} />
              {LEVEL_LABEL[l.id]}
            </button>
          )
        })}
      </div>
      <p className="mt-2 flex items-center justify-center gap-1 text-xs font-bold text-[#6B6B6B]">
        <Unlock size={12} strokeWidth={3} /> Acceso libre: puedes empezar cualquier lección, gratis
      </p>
    </div>
  )
}

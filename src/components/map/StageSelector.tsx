import { Lock } from 'lucide-react'
import { Sticker } from '../ui/Sticker'

const STAGES = [
  { id: 1 as const, title: 'Etapa 1', name: 'Fundamentos', emoji: '🌱', color: '#58CC02' },
  { id: 2 as const, title: 'Etapa 2', name: 'Avanzado', emoji: '🏔️', color: '#CE82FF' },
]

/** Elige la etapa del curso. La 2 muestra un candado hasta terminar la 1. */
export function StageSelector({ stage, stage1Left, onSelect }: { stage: 1 | 2; stage1Left: number; onSelect: (s: 1 | 2) => void }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-2" role="tablist" aria-label="Etapa del curso">
      {STAGES.map((s) => {
        const active = s.id === stage
        const locked = s.id === 2 && stage1Left > 0
        return (
          <button
            key={s.id}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(s.id)}
            className="flex items-center gap-2 rounded-2xl border-2 border-b-4 px-3 py-2 text-left transition-colors"
            style={active ? { backgroundColor: s.color, borderColor: s.color, color: 'white' } : { borderColor: '#E5E5E5', color: '#4B4B4B' }}
          >
            <span className="text-2xl" aria-hidden>
              <Sticker e={s.emoji} size={28} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-extrabold uppercase opacity-80">{s.title}</span>
              <span className="block font-extrabold">{s.name}</span>
            </span>
            {locked && <Lock size={18} strokeWidth={3} aria-label="Bloqueada" />}
          </button>
        )
      })}
    </div>
  )
}

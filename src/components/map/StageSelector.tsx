import { Lock } from 'lucide-react'
import { Sticker } from '../ui/Sticker'

const STAGES = [
  { id: 1 as const, title: 'Etapa 1', name: 'Fundamentos', emoji: '🌱', color: '#58CC02' },
  { id: 2 as const, title: 'Etapa 2', name: 'Avanzado', emoji: '🏔️', color: '#CE82FF' },
  { id: 3 as const, title: 'Etapa 3', name: 'Experto', emoji: '👑', color: '#FF9600' },
]

type StageId = 1 | 2 | 3

/** Elige la etapa del curso. Cada etapa muestra un candado hasta terminar la anterior. */
export function StageSelector({ stage, count, isOpen, onSelect }: { stage: StageId; count: number; isOpen: (s: StageId) => boolean; onSelect: (s: StageId) => void }) {
  return (
    <div className={`mb-4 grid gap-2 ${count === 3 ? 'grid-cols-3' : 'grid-cols-2'}`} role="tablist" aria-label="Etapa del curso">
      {STAGES.slice(0, count).map((s) => {
        const active = s.id === stage
        const locked = !isOpen(s.id)
        return (
          <button
            key={s.id}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(s.id)}
            className={`flex items-center rounded-2xl border-2 border-b-4 text-left transition-colors ${count === 3 ? 'gap-1 px-2 py-2' : 'gap-2 px-3 py-2'}`}
            style={active ? { backgroundColor: s.color, borderColor: s.color, color: 'white' } : { borderColor: '#E5E5E5', color: '#4B4B4B' }}
          >
            <span className="text-2xl" aria-hidden>
              <Sticker e={s.emoji} size={count === 3 ? 22 : 28} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-extrabold uppercase opacity-80">{s.title}</span>
              <span className={`block truncate font-extrabold ${count === 3 ? 'text-sm' : ''}`}>{s.name}</span>
            </span>
            {locked && <Lock size={18} strokeWidth={3} aria-label="Bloqueada" />}
          </button>
        )
      })}
    </div>
  )
}

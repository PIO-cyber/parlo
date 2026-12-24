import { Check, Lock, Play } from 'lucide-react'
import { useState } from 'react'
import { LEVEL_LABEL } from '../../data/course'
import { SCENARIOS } from '../../data/chessGames'
import { KIKO_LEVELS } from '../../lib/chessAi'
import { useProgress, kikoFor } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'
import { loadSavedGame, type SavedGame } from './GameScreen'

interface Props {
  onPlay: (scenarioId: string) => void
  onResume: (g: SavedGame) => void
}

/** Tarjeta «Jugar con Kiko» del curso de Ajedrez, con la lista de partidas. */
export function KikoCard({ onPlay, onResume }: Props) {
  const { progress } = useProgress()
  const [open, setOpen] = useState(false)
  const saved = loadSavedGame()
  const info = KIKO_LEVELS[progress.kiko.level - 1]
  const fullUnlocked = progress.chessWon.some((id) => id !== 'full')

  return (
    <>
      <div className="mb-6 flex items-center gap-4 rounded-3xl border-b-4 border-[#6D3FA0] bg-gradient-to-br from-[#8E44C4] to-[#CE82FF] p-5 text-white">
        <span className="text-5xl" aria-hidden>
          🦊
        </span>
        <div className="flex-1">
          <p className="text-xs font-extrabold uppercase tracking-widest opacity-90">Partidas</p>
          <h3 className="text-xl font-extrabold">Juega contra Kiko</h3>
          <p className="text-sm font-bold opacity-95">
            Nivel {progress.kiko.level}: {info.name}. {saved ? 'Tienes una partida a medias.' : 'Sin vidas en juego.'}
          </p>
        </div>
        <Button3D variant="gold" size="sm" onClick={() => (saved ? onResume(saved) : setOpen(true))} className="flex items-center gap-1">
          <Play size={16} fill="currentColor" /> {saved ? 'Seguir' : 'Jugar'}
        </Button3D>
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <h2 className="pr-8 text-2xl font-extrabold text-[#4B4B4B]">♟️ Partidas con Kiko</h2>
        <p className="mt-1 text-sm font-bold text-[#6B6B6B]">
          Cada partida tiene su propio nivel de Kiko: si le ganas dos seguidas en esa partida, sube; si pierdes dos, baja. Las nuevas empiezan en el nivel {progress.kiko.level} ({info.text.toLowerCase()}).
          Ganar da +50 XP y 5 💎, y la primera victoria del día, una pieza del traje.
        </p>
        <div className="mt-4 grid gap-2">
          {SCENARIOS.map((s) => {
            const locked = s.id === 'full' && !fullUnlocked
            const won = progress.chessWon.includes(s.id)
            return (
              <button
                key={s.id}
                disabled={locked}
                onClick={() => {
                  setOpen(false)
                  onPlay(s.id)
                }}
                className="flex items-center gap-3 rounded-2xl border-2 border-b-4 border-[#E5E5E5] p-3 text-left hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:hover:bg-white"
              >
                <span className="text-3xl" aria-hidden>
                  {s.emoji}
                </span>
                <span className="flex-1">
                  <span className="block font-extrabold text-[#4B4B4B]">{s.title}</span>
                  <span className="block text-xs font-bold text-[#6B6B6B]">
                    Kiko nv. {kikoFor(progress, s.id).level} · {s.level ? `${LEVEL_LABEL[s.level]} · ` : ''}
                    {s.description}
                  </span>
                </span>
                {locked ? (
                  <Lock size={20} className="text-[#6B6B6B]" aria-label="Bloqueada" />
                ) : won ? (
                  <Check size={22} strokeWidth={3} className="text-[#58CC02]" aria-label="Ganada" />
                ) : null}
              </button>
            )
          })}
        </div>
      </Modal>
    </>
  )
}

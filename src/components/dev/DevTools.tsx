import { AnimatePresence, motion } from 'framer-motion'
import { Wrench } from 'lucide-react'
import { useState } from 'react'
import { useProgress } from '../../store/useProgress'

/** Panel discreto en el pie de página para simular estados durante las pruebas. */
export function DevTools({ onJumpAdvanced }: { onJumpAdvanced: () => void }) {
  const api = useProgress()
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const run = (label: string, fn: () => string | void) => {
    const msg = fn()
    setToast(typeof msg === 'string' ? msg : label)
    window.setTimeout(() => setToast(null), 2200)
  }

  const tools: { label: string; action: () => string | void }[] = [
    { label: '🔥 Perder racha', action: () => (api.simulateStreakLoss(), 'Racha perdida: evento de rescate activado') },
    {
      label: '🎁 Ganar pieza de traje',
      action: () => {
        const name = api.grantPiece()
        return name ? `Pieza conseguida: ${name}` : 'Ya tienes todas las piezas'
      },
    },
    { label: '👑 Saltar a Avanzado', action: () => (api.jumpToLevel('advanced'), onJumpAdvanced(), 'Niveles anteriores completados') },
    { label: '🔋 Recargar fuerza', action: () => (api.refillHearts(false), 'Fuerza al máximo') },
    { label: '🪫 Quitar fuerza', action: () => { api.loseHeart(100); return 'Te quedaste sin fuerza' } },
    { label: '💎 +500 gemas', action: () => (api.addGems(500), '+500 gemas') },
    {
      label: '♻️ Reiniciar todo',
      action: () => {
        if (!window.confirm('¿Borrar todo el progreso guardado?')) return 'Cancelado'
        api.reset()
        return 'Progreso reiniciado'
      },
    },
  ]

  return (
    <footer className="mt-16 border-t-2 border-dashed border-[#E5E5E5] pt-4 pb-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="mx-auto flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-extrabold uppercase tracking-wide text-[#CFCFCF] hover:text-[#6B6B6B]"
      >
        <Wrench size={12} /> Herramientas de prueba (Dev)
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {tools.map((t) => (
                <button
                  key={t.label}
                  onClick={() => run(t.label, t.action)}
                  className="rounded-xl border-2 border-[#E5E5E5] px-3 py-1.5 text-xs font-extrabold text-[#6B6B6B] hover:border-[#CFCFCF] hover:bg-[#F7F7F7]"
                >
                  {t.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-center text-[11px] font-bold text-[#CFCFCF]">
              Racha {api.progress.streak} · perdida {api.progress.lostStreak} · rescate {api.progress.repair.active ? `${api.progress.repair.progress}/3` : 'inactivo'} · piezas{' '}
              {api.progress.pieces.filter((x) => x.includes('-tile')).length} piezas de rompecabezas
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-2xl bg-[#4B4B4B] px-4 py-2 text-sm font-extrabold text-white shadow-lg"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}

import { useAccount } from '../../store/useAccount'
import type { Progress } from '../../types'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'

const summary = (p: Progress) => `${p.xp} XP · racha ${p.streak} · ${Object.keys(p.completed).length} lecciones`

/** Al entrar, si la nube y este dispositivo tienen progresos distintos, se elige cuál conservar. */
export function ConflictModal() {
  const { conflict, resolveConflict } = useAccount()
  return (
    <Modal open={!!conflict}>
      {conflict && (
        <div className="text-center">
          <p className="text-5xl">☁️</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#4B4B4B]">¿Con qué progreso sigues?</h2>
          <p className="mt-1 text-sm font-bold text-[#6B6B6B]">Tu cuenta y este dispositivo tienen progresos distintos. El otro se reemplaza.</p>
          <div className="mt-5 grid gap-3">
            <Button3D variant="blue" onClick={() => resolveConflict('cloud')}>
              <span className="block">El de mi cuenta</span>
              <span className="block text-xs opacity-90">{summary(conflict.cloud)}</span>
            </Button3D>
            <Button3D variant="secondary" onClick={() => resolveConflict('local')}>
              <span className="block">El de este dispositivo</span>
              <span className="block text-xs opacity-80">{summary(conflict.local)}</span>
            </Button3D>
          </div>
        </div>
      )}
    </Modal>
  )
}

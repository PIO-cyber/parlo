import { motion } from 'framer-motion'
import { Shield, X } from 'lucide-react'
import { useProgress } from '../../store/useProgress'

/** Avisa de que un protector salvó la racha mientras no estabas. */
export function FreezeNotice() {
  const { progress, dismissFreezeNotice } = useProgress()
  const n = progress.freezeNotice
  if (!n) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 flex items-center gap-3 rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#DDF4FF] p-4"
    >
      <Shield size={36} className="shrink-0 text-[#1CB0F6]" fill="#1CB0F6" fillOpacity={0.25} />
      <p className="flex-1 font-bold text-[#1F5F80]">
        <span className="font-extrabold">¡Racha a salvo!</span> {n === 1 ? 'Se gastó 1 protector' : `Se gastaron ${n} protectores`} y tu racha de 🔥{' '}
        {progress.streak} sigue en pie. Practica hoy para sumar otro día.
      </p>
      <button onClick={dismissFreezeNotice} className="rounded-lg p-1 text-[#1899D6] hover:bg-white/60" aria-label="Cerrar aviso">
        <X size={20} strokeWidth={3} />
      </button>
    </motion.div>
  )
}

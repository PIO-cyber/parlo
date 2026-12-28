import { motion } from 'framer-motion'
import { MAX_HEARTS } from '../../store/useProgress'

/** Color de la batería según cuánta fuerza queda */
export function fuerzaColor(value: number) {
  const pct = value / MAX_HEARTS
  return pct > 0.5 ? '#58CC02' : pct > 0.2 ? '#FFC800' : '#FF4B4B'
}

/** Batería de fuerza: se vacía con cada ejercicio y se llena con el tiempo. */
export function FuerzaBattery({ value, size = 26, className = '' }: { value: number; size?: number; className?: string }) {
  const pct = Math.max(0, Math.min(1, value / MAX_HEARTS))
  const color = fuerzaColor(value)
  const w = size * 1.5
  return (
    <svg width={w} height={size} viewBox="0 0 36 24" className={className} aria-hidden>
      <rect x="1.5" y="3" width="29" height="18" rx="4.5" fill="#fff" stroke="#4B4B4B" strokeWidth="2.5" />
      <rect x="31" y="8.5" width="3.5" height="7" rx="1.5" fill="#4B4B4B" />
      <motion.rect
        x="4.5"
        y="6"
        height="12"
        rx="2.5"
        fill={color}
        initial={false}
        animate={{ width: Math.max(pct > 0 ? 2.5 : 0, 23 * pct) }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      />
      <rect x="4.5" y="6" width="23" height="4" rx="2" fill="#fff" opacity="0.35" />
      <path d="M17.5 7 L13 13 H16.5 L15 18 L20 11 H16.5 Z" fill="#fff" stroke="#4B4B4B" strokeWidth="1" strokeLinejoin="round" opacity={pct > 0.15 ? 0.95 : 0.6} />
    </svg>
  )
}

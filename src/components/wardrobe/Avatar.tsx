import { motion } from 'framer-motion'
import { useId } from 'react'
import { OUTFITS } from '../../data/outfits'
import type { Slot } from '../../types'

/** Para cada hueco, el id del traje cuya pieza se muestra. */
export type AvatarSlots = Partial<Record<Slot, string>>

export const slotsForOutfit = (outfitId: string | null): AvatarSlots => {
  const outfit = OUTFITS.find((o) => o.id === outfitId)
  if (!outfit) return {}
  return Object.fromEntries(outfit.pieces.map((p) => [p.slot, outfit.id]))
}

interface Props {
  slots?: AvatarSlots
  size?: number
  speaking?: boolean
  listening?: boolean
  className?: string
}

/** Kiko, el zorro mascota de Kiko - Juega y aprende, dibujado por capas en SVG. */
export function Avatar({ slots = {}, size = 160, speaking = false, listening = false, className = '' }: Props) {
  const uid = useId().replace(/:/g, '')
  const clip = `clip-${uid}`
  const bg = slots.background
  const shirt = slots.shirt
  const helmet = slots.helmet
  const accessory = slots.accessory

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label="Kiko, el zorro">
      <defs>
        <clipPath id={clip}>
          <circle cx="100" cy="100" r="100" />
        </clipPath>
        <linearGradient id={`jungle-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9BE15D" />
          <stop offset="1" stopColor="#3FA34D" />
        </linearGradient>
        <radialGradient id={`space-${uid}`} cx="0.3" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#3B2F8F" />
          <stop offset="1" stopColor="#0B0E2A" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${clip})`}>
        {/* ── Fondo ── */}
        {bg === 'explorer' ? (
          <g>
            <rect width="200" height="200" fill={`url(#jungle-${uid})`} />
            <circle cx="160" cy="38" r="16" fill="#FFE066" />
            {[
              [10, 30, -30],
              [30, 10, 20],
              [185, 120, 40],
              [175, 150, -20],
              [15, 140, 30],
            ].map(([x, y, r], i) => (
              <ellipse key={i} cx={x} cy={y} rx="26" ry="10" fill="#2D7A38" transform={`rotate(${r} ${x} ${y})`} />
            ))}
          </g>
        ) : bg === 'astronaut' ? (
          <g>
            <rect width="200" height="200" fill={`url(#space-${uid})`} />
            <ellipse cx="50" cy="150" rx="70" ry="30" fill="#7B3FE4" opacity="0.35" />
            {[
              [20, 25],
              [45, 60],
              [170, 20],
              [150, 80],
              [30, 110],
              [185, 140],
              [80, 18],
              [120, 35],
            ].map(([x, y], i) => (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r={i % 3 === 0 ? 2 : 1.3}
                fill="white"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </g>
        ) : (
          <g>
            <rect width="200" height="200" fill="#DDF4FF" />
            <ellipse cx="100" cy="215" rx="140" ry="60" fill="#C8ECFF" />
          </g>
        )}

        {/* ── Cuerpo / camiseta ── */}
        {shirt === 'explorer' ? (
          <g>
            <ellipse cx="100" cy="195" rx="62" ry="52" fill="#C8A96A" />
            <path d="M84 146 L100 166 L116 146" fill="#F7931E" stroke="#A88A4E" strokeWidth="3" />
            <rect x="66" y="166" width="20" height="16" rx="3" fill="#B59658" stroke="#A88A4E" strokeWidth="2" />
            <rect x="114" y="166" width="20" height="16" rx="3" fill="#B59658" stroke="#A88A4E" strokeWidth="2" />
            <circle cx="100" cy="176" r="2.5" fill="#6B4E2A" />
            <circle cx="100" cy="188" r="2.5" fill="#6B4E2A" />
          </g>
        ) : shirt === 'astronaut' ? (
          <g>
            <ellipse cx="100" cy="195" rx="64" ry="54" fill="#F4F4F4" stroke="#D6D6D6" strokeWidth="3" />
            <rect x="80" y="160" width="40" height="26" rx="6" fill="#1CB0F6" />
            <circle cx="90" cy="173" r="4" fill="#FF4B4B" />
            <circle cx="102" cy="173" r="4" fill="#FFC800" />
            <circle cx="113" cy="173" r="3" fill="#58CC02" />
            <ellipse cx="100" cy="144" rx="44" ry="9" fill="#CFCFCF" />
          </g>
        ) : (
          <g>
            <ellipse cx="100" cy="195" rx="62" ry="52" fill="#58CC02" />
            <path d="M86 146 Q100 160 114 146" fill="#F7931E" stroke="#58A700" strokeWidth="4" />
          </g>
        )}

        {/* ── Accesorio de pecho (prismáticos) ── */}
        {accessory === 'explorer' && (
          <g>
            <path d="M70 140 Q100 175 130 140" fill="none" stroke="#6B4E2A" strokeWidth="3" />
            <rect x="94" y="152" width="12" height="7" rx="2" fill="#3C3C3C" />
            <circle cx="88" cy="158" r="10" fill="#3C3C3C" />
            <circle cx="112" cy="158" r="10" fill="#3C3C3C" />
            <circle cx="88" cy="158" r="5.5" fill="#6FC3F7" />
            <circle cx="112" cy="158" r="5.5" fill="#6FC3F7" />
          </g>
        )}

        {/* ── Cabeza de Kiko ── */}
        <g>
          <polygon points="56,64 62,16 94,48" fill="#F7931E" />
          <polygon points="64,56 66,30 85,48" fill="#FFB38A" />
          <polygon points="144,64 138,16 106,48" fill="#F7931E" />
          <polygon points="136,56 134,30 115,48" fill="#FFB38A" />
          <ellipse cx="100" cy="82" rx="47" ry="41" fill="#F7931E" />
          <ellipse cx="70" cy="98" rx="16" ry="11" fill="#FFF5E8" />
          <ellipse cx="130" cy="98" rx="16" ry="11" fill="#FFF5E8" />
          <ellipse cx="100" cy="102" rx="27" ry="19" fill="#FFF5E8" />
          <circle cx="72" cy="91" r="5" fill="#FF8FA3" opacity="0.5" />
          <circle cx="128" cy="91" r="5" fill="#FF8FA3" opacity="0.5" />

          {/* ojos con parpadeo */}
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={{ duration: 4, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
          >
            <ellipse cx="82" cy="76" rx="6.5" ry="7.5" fill="#3C3C3C" />
            <ellipse cx="118" cy="76" rx="6.5" ry="7.5" fill="#3C3C3C" />
            <circle cx="84.5" cy="73" r="2.4" fill="white" />
            <circle cx="120.5" cy="73" r="2.4" fill="white" />
          </motion.g>
          {listening && (
            <g stroke="#3C3C3C" strokeWidth="3" strokeLinecap="round">
              <path d="M74 62 L90 64" />
              <path d="M126 62 L110 64" />
            </g>
          )}

          <ellipse cx="100" cy="93" rx="6.5" ry="4.5" fill="#3C3C3C" />

          {/* boca: se anima al hablar */}
          {speaking ? (
            <motion.ellipse
              cx="100"
              cy="106"
              rx="7"
              fill="#7A1F2B"
              animate={{ ry: [2, 6.5, 3, 7, 2.5, 5, 2] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            />
          ) : (
            <path d="M89 103 Q100 113 111 103" fill="none" stroke="#3C3C3C" strokeWidth="3" strokeLinecap="round" />
          )}
        </g>

        {/* ── Casco ── */}
        {helmet === 'explorer' && (
          <g>
            <path d="M56 50 Q100 -4 144 50 Z" fill="#E8C98E" />
            <rect x="58" y="42" width="84" height="8" fill="#8B5E34" />
            <ellipse cx="100" cy="51" rx="60" ry="9" fill="#D9B77E" />
          </g>
        )}
        {helmet === 'astronaut' && (
          <g>
            <circle cx="100" cy="80" r="62" fill="#ADD8FF" fillOpacity="0.22" stroke="#EDEDED" strokeWidth="6" />
            <path d="M58 60 Q66 34 92 26" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
          </g>
        )}
      </g>

      {/* ── Accesorio flotante (planeta) ── */}
      {accessory === 'astronaut' && (
        <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
          <circle cx="166" cy="40" r="14" fill="#FF9F1C" />
          <circle cx="161" cy="35" r="3" fill="#FFB84D" />
          <ellipse cx="166" cy="40" rx="25" ry="6" fill="none" stroke="#FFD166" strokeWidth="3" transform="rotate(-20 166 40)" />
        </motion.g>
      )}
    </svg>
  )
}

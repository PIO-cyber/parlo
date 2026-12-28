import { motion } from 'framer-motion'
import { useId } from 'react'
import { OUTFITS } from '../../data/outfits'
import type { Slot } from '../../types'
import { EXTRA_BACK, EXTRA_BG, EXTRA_CHEST, EXTRA_FLOAT, EXTRA_HAT, EXTRA_SHIRT, EXTRA_SLEEVE } from './outfitArt'

/** Para cada hueco, el id del traje cuya pieza se muestra. */
export type AvatarSlots = Partial<Record<Slot, string>>

export const slotsForOutfit = (outfitId: string | null): AvatarSlots => {
  const outfit = OUTFITS.find((o) => o.id === outfitId)
  if (!outfit) return {}
  return Object.fromEntries(outfit.pieces.map((p) => [p.slot, outfit.id]))
}

/** Pose de Kiko: cada una trae su cara (saludar sonríe, celebrar cierra los ojos de alegría, pensar mira arriba…) */
export type KikoPose = 'idle' | 'wave' | 'cheer' | 'think' | 'sad'

interface Props {
  slots?: AvatarSlots
  size?: number
  speaking?: boolean
  listening?: boolean
  pose?: KikoPose
  className?: string
}

/** Ángulo de cada brazo (0 = colgando; el izquierdo gira hacia fuera con +, el derecho con −) y vaivén animado */
const ARMS: Record<KikoPose, { left: [number, number]; right: [number, number]; front?: boolean }> = {
  idle: { left: [18, 0], right: [-18, 0] },
  wave: { left: [18, 0], right: [-140, 18] },
  cheer: { left: [145, 10], right: [-145, 10] },
  think: { left: [18, 0], right: [152, 0], front: true },
  sad: { left: [4, 0], right: [-4, 0] },
}

const SHOULDER_Y = 152

/** Brazo con manga del color del traje y pata oscura de zorro */
function Arm({ x, angle, swing, sleeve, stroke, fur }: { x: number; angle: number; swing: number; sleeve: string; stroke: string; fur: string }) {
  return (
    <g transform={`rotate(${angle} ${x} ${SHOULDER_Y})`}>
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: `${x}px ${SHOULDER_Y}px` }}
        animate={swing ? { rotate: [0, swing, 0, swing, 0] } : { rotate: 0 }}
        transition={swing ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : undefined}
      >
        <path
          d={`M${x - 11} ${SHOULDER_Y - 4} Q${x} ${SHOULDER_Y - 12} ${x + 11} ${SHOULDER_Y - 4} L${x + 9} ${SHOULDER_Y + 22} Q${x} ${SHOULDER_Y + 27} ${x - 9} ${SHOULDER_Y + 22} Z`}
          fill={sleeve}
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x={x - 7.5} y={SHOULDER_Y + 19} width="15" height="12" rx="6" fill={fur} />
        <circle cx={x} cy={SHOULDER_Y + 35} r="10" fill="#5A2E0E" />
        <circle cx={x - 3} cy={SHOULDER_Y + 32} r="2.4" fill="#7A4420" />
      </motion.g>
    </g>
  )
}

/** Kiko, el zorro mascota de Kiko - Juega y aprende, dibujado por capas en SVG. */
export function Avatar({ slots = {}, size = 160, speaking = false, listening = false, pose = 'idle', className = '' }: Props) {
  const uid = useId().replace(/:/g, '')
  const clip = `clip-${uid}`
  const bg = slots.background
  const shirt = slots.shirt
  const helmet = slots.helmet
  const accessory = slots.accessory
  const arms = ARMS[pose]
  const sleeve = shirt && EXTRA_SLEEVE[shirt] ? EXTRA_SLEEVE[shirt] : shirt === 'explorer' ? ['#C8A96A', '#A88A4E'] : shirt === 'astronaut' ? ['#F4F4F4', '#D6D6D6'] : ['#58CC02', '#58A700']
  const armL = <Arm x={58} angle={arms.left[0]} swing={arms.left[1]} sleeve={sleeve[0]} stroke={sleeve[1]} fur={`url(#fur-${uid})`} />
  const armR = <Arm x={142} angle={arms.right[0]} swing={-arms.right[1]} sleeve={sleeve[0]} stroke={sleeve[1]} fur={`url(#fur-${uid})`} />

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
        <radialGradient id={`fur-${uid}`} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FF9A3C" />
          <stop offset="1" stopColor="#E8610F" />
        </radialGradient>
        <linearGradient id={`muzzle-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFAF2" />
          <stop offset="1" stopColor="#FFE6C9" />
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
        ) : bg && EXTRA_BG[bg] ? (
          EXTRA_BG[bg]
        ) : (
          <g>
            <rect width="200" height="200" fill="#DDF4FF" />
            <ellipse cx="100" cy="215" rx="140" ry="60" fill="#C8ECFF" />
          </g>
        )}

        {/* ── Cola (se mueve) ── */}
        <motion.g
          style={{ transformBox: 'view-box', transformOrigin: '140px 196px' }}
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M138 198 C160 184 186 156 178 124 C174 108 160 108 162 124 C165 146 148 170 128 186 Z" fill={`url(#fur-${uid})`} />
          <path d="M178 124 C174 108 160 108 162 124 C167 119 173 119 178 124 Z" fill="#FFF8EE" />
        </motion.g>

        {accessory && EXTRA_BACK[accessory]}

        {/* ── Cuello con pelo blanco ── */}
        <ellipse cx="100" cy="134" rx="30" ry="24" fill={`url(#fur-${uid})`} />
        <path d="M84 120 C88 138 112 138 116 120 C110 128 90 128 84 120 Z" fill="#FFF8EE" />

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
        ) : shirt && EXTRA_SHIRT[shirt] ? (
          EXTRA_SHIRT[shirt]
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

        {accessory && EXTRA_CHEST[accessory]}

        {/* ── Brazos ── */}
        {armL}
        {!arms.front && armR}

        {/* ── Cabeza de Kiko: más grande, estilo caricatura; se balancea un poco, junto con el casco ── */}
        <motion.g
          style={{ transformBox: 'view-box', transformOrigin: '100px 130px' }}
          animate={pose === 'sad' ? { rotate: 0, y: 4 } : pose === 'cheer' ? { rotate: [-4, 4, -4], y: [0, -3, 0] } : { rotate: [-2, 2, -2] }}
          transition={{ duration: pose === 'cheer' ? 1.2 : 5, repeat: pose === 'sad' ? 0 : Infinity, ease: 'easeInOut' }}
        >
        <g transform="translate(100 130) scale(1.1) translate(-100 -130)">
          {/* orejas (la derecha es la izquierda en espejo) */}
          {[false, true].map((mirror) => (
            <g key={String(mirror)} transform={mirror ? 'translate(200 0) scale(-1 1)' : undefined}>
              <path d="M56 72 C48 50 50 26 62 12 C76 20 92 36 98 52 Z" fill={`url(#fur-${uid})`} />
              <path d="M63 60 C59 46 60 32 66 23 C75 31 85 42 89 51 Z" fill="#FFD9C2" />
              <path d="M62 12 C56 19 52 29 52 38 C58 30 68 24 80 22 C74 17 68 13 62 12 Z" fill="#5A2A0E" />
            </g>
          ))}

          {/* cara */}
          <ellipse cx="100" cy="84" rx="48" ry="41" fill={`url(#fur-${uid})`} />
          {/* mechones de las mejillas */}
          {[false, true].map((mirror) => (
            <path
              key={String(mirror)}
              transform={mirror ? 'translate(200 0) scale(-1 1)' : undefined}
              d="M56 88 C48 96 44 104 42 112 C50 108 54 110 58 114 C60 108 64 104 70 102 Z"
              fill={`url(#fur-${uid})`}
            />
          ))}
          {/* mancha clara en la frente */}
          <path d="M100 46 C93 58 93 72 100 80 C107 72 107 58 100 46 Z" fill="#FFC27A" opacity="0.55" />
          {/* hocico blanco */}
          <path
            d="M100 80 C86 80 66 89 58 102 C70 118 86 125 100 125 C114 125 130 118 142 102 C134 89 114 80 100 80 Z"
            fill={`url(#muzzle-${uid})`}
          />
          {/* mejillas sonrosadas */}
          <ellipse cx="69" cy="98" rx="7.5" ry="4.5" fill="#FF8FA3" opacity="0.55" />
          <ellipse cx="131" cy="98" rx="7.5" ry="4.5" fill="#FF8FA3" opacity="0.55" />

          {/* cejas */}
          <g stroke="#B85A10" strokeWidth="3" strokeLinecap="round" fill="none">
            {pose === 'sad' ? (
              <>
                <path d="M74 62 L90 58" />
                <path d="M126 62 L110 58" />
              </>
            ) : pose === 'think' ? (
              <>
                <path d="M74 63 Q82 60 90 63" />
                <path d="M126 58 Q118 53 110 57" />
              </>
            ) : listening ? (
              <>
                <path d="M73 63 L90 66" />
                <path d="M127 63 L110 66" />
              </>
            ) : (
              <>
                <path d="M74 64 Q82 59 90 63" />
                <path d="M126 64 Q118 59 110 63" />
              </>
            )}
          </g>

          {/* ojos: grandes y brillantes, con parpadeo; cambian con la pose */}
          {pose === 'cheer' ? (
            <g stroke="#2B2B2B" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M75 80 Q82 70 89 80" />
              <path d="M111 80 Q118 70 125 80" />
            </g>
          ) : pose === 'wave' ? (
            <g>
              <ellipse cx="82" cy="78" rx="10.5" ry="12" fill="white" stroke="#2B2B2B" strokeWidth="1.6" />
              <ellipse cx="82.5" cy="79" rx="7.5" ry="9" fill="#2F80D6" />
              <ellipse cx="82.5" cy="79" rx="4.6" ry="5.8" fill="#14284B" />
              <circle cx="85" cy="74.5" r="3.2" fill="white" />
              <circle cx="79.5" cy="84" r="1.5" fill="white" opacity="0.85" />
              {/* guiño */}
              <path d="M111 79 Q118 84 125 79" stroke="#2B2B2B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <motion.g
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={{ scaleY: [1, 1, 0.1, 1] }}
              transition={{ duration: 4, times: [0, 0.92, 0.96, 1], repeat: Infinity }}
            >
              {[82, 118].map((cx) => (
                <g key={cx}>
                  <ellipse cx={cx} cy="78" rx="10.5" ry={pose === 'sad' ? 9.5 : 12} fill="white" stroke="#2B2B2B" strokeWidth="1.6" />
                  <ellipse cx={cx + 0.5} cy={pose === 'think' ? 75 : 79} rx="7.5" ry={pose === 'sad' ? 7.5 : 9} fill="#2F80D6" />
                  <ellipse cx={cx + 0.5} cy={pose === 'think' ? 75 : 79} rx="4.6" ry={pose === 'sad' ? 4.8 : 5.8} fill="#14284B" />
                  {/* al pensar mira hacia arriba */}
                  <circle cx={cx + 3} cy={pose === 'think' ? 71 : 74.5} r="3.2" fill="white" />
                  <circle cx={cx - 2.5} cy={pose === 'think' ? 79 : 84} r="1.5" fill="white" opacity="0.85" />
                </g>
              ))}
            </motion.g>
          )}
          {pose === 'sad' && (
            <motion.path
              d="M124 88 Q121 94 124 97 Q127 94 124 88 Z"
              fill="#6FC3F7"
              animate={{ y: [0, 6, 0], opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}

          {/* nariz */}
          <path d="M92.5 92 Q100 87.5 107.5 92 Q104.5 99.5 100 100.5 Q95.5 99.5 92.5 92 Z" fill="#2B2B2B" />
          <ellipse cx="97.5" cy="91.5" rx="2.4" ry="1.2" fill="white" opacity="0.7" />

          {/* boca: se anima al hablar */}
          {speaking ? (
            <g>
              <motion.ellipse
                cx="100"
                cy="109"
                rx="7"
                fill="#7A1F2B"
                animate={{ ry: [2, 6.5, 3, 7, 2.5, 5, 2] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              />
              <ellipse cx="100" cy="112" rx="4" ry="2" fill="#FF7A90" />
            </g>
          ) : pose === 'cheer' || pose === 'wave' ? (
            <g>
              <path d="M88 104 Q100 120 112 104 Z" fill="#7A1F2B" stroke="#2B2B2B" strokeWidth="2.2" strokeLinejoin="round" />
              <ellipse cx="100" cy="112" rx="5" ry="2.5" fill="#FF7A90" />
            </g>
          ) : pose === 'sad' ? (
            <path d="M100 100.5 L100 104 M91 111 Q100 103 109 111" fill="none" stroke="#2B2B2B" strokeWidth="2.6" strokeLinecap="round" />
          ) : pose === 'think' ? (
            <path d="M100 100.5 L100 104 M93 108 Q100 106 108 109" fill="none" stroke="#2B2B2B" strokeWidth="2.6" strokeLinecap="round" />
          ) : (
            <g>
              {/* sonrisa abierta, como en el dibujo nuevo de Kiko */}
              <path d="M100 100.5 L100 103.5" stroke="#2B2B2B" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M89 103.5 Q100 117 111 103.5 Q100 107 89 103.5 Z" fill="#7A1F2B" stroke="#2B2B2B" strokeWidth="2.2" strokeLinejoin="round" />
              <ellipse cx="100" cy="110" rx="4.5" ry="2.2" fill="#FF7A90" />
            </g>
          )}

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
        {helmet && EXTRA_HAT[helmet]}
        </g>
        </motion.g>

        {arms.front && armR}
      </g>

      {/* ── Accesorio flotante (planeta) ── */}
      {accessory === 'astronaut' && (
        <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
          <circle cx="166" cy="40" r="14" fill="#FF9F1C" />
          <circle cx="161" cy="35" r="3" fill="#FFB84D" />
          <ellipse cx="166" cy="40" rx="25" ry="6" fill="none" stroke="#FFD166" strokeWidth="3" transform="rotate(-20 166 40)" />
        </motion.g>
      )}
      {accessory && EXTRA_FLOAT[accessory]}
    </svg>
  )
}

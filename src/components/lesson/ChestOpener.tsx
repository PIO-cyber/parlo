import confetti from 'canvas-confetti'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { useRef, useState } from 'react'
import { sounds } from '../../lib/sounds'
import { CHEST_INFO, CHEST_PLAN_DAYS, CHEST_TIERS, type ChestResult, type ChestTier, PLANS, rollChest, useProgress } from '../../store/useProgress'

const TAPS = 5
/** Transición suave de colores */
const SMOOTH = { duration: 0.6, ease: 'easeInOut' } as const

/**
 * Cofre que sale cada 2 lecciones nuevas. Se abre con 5 toques: con cada toque el cofre sube de categoría
 * (marrón → verde → azul → morado → amarillo) hasta la que tocó, y se rellena un circulito con ese color.
 */
export function ChestOpener({ onOpened }: { onOpened?: (c: ChestResult) => void }) {
  const { openChest } = useProgress()
  const [taps, setTaps] = useState(0)
  const [result, setResult] = useState<ChestResult | null>(null)
  // El premio se decide al primer toque; los toques solo lo van mostrando
  const rolled = useRef<ChestResult | null>(null)
  const shake = useAnimationControls()

  /** Categoría que se ve después de n toques: sube una por toque y se detiene en la que tocó */
  const tierAt = (n: number): ChestTier => {
    if (!rolled.current || n === 0) return 'comun'
    const top = CHEST_TIERS.indexOf(rolled.current.tier)
    return CHEST_TIERS[Math.min(n - 1, top)]
  }
  const shown = result ? result.tier : tierAt(taps)
  const info = CHEST_INFO[shown]

  const tap = () => {
    if (result) return
    if (!rolled.current) rolled.current = rollChest()
    const n = taps + 1
    const up = tierAt(n) !== tierAt(taps) && n > 1
    setTaps(n)
    shake.start({
      rotate: [0, -6 - n * 2, 6 + n * 2, -3, 0],
      scale: up ? [1, 1.25, 0.95, 1.05, 1] : [1, 1.06 + n * 0.02, 1],
      transition: { duration: up ? 0.55 : 0.35 },
    })
    if (n < TAPS) {
      if (up) sounds.piece()
      else sounds.correct()
      return
    }
    const c = openChest(rolled.current)
    setResult(c)
    sounds.fanfare()
    const big = c.tier === 'epico' || c.tier === 'legendario'
    confetti({ particleCount: big ? 220 : 90, spread: big ? 120 : 80, origin: { y: 0.55 }, colors: [CHEST_INFO[c.tier].color, '#FFFFFF', CHEST_INFO[c.tier].dark] })
    onOpened?.(c)
  }

  return (
    <motion.div
      className="relative mt-6 w-full overflow-hidden rounded-2xl border-2 p-4"
      animate={{ backgroundColor: `${info.color}22`, borderColor: info.color }}
      transition={SMOOTH}
    >
      {/* Fondo que se tiñe suavemente del color de la categoría */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{ background: `radial-gradient(circle at 50% 45%, ${info.color}55 0%, transparent 65%)` }}
        transition={SMOOTH}
        aria-hidden
      />
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div key="closed" exit={{ opacity: 0, scale: 0.9 }} className="relative flex flex-col items-center">
            <p className="font-extrabold text-[#4B4B4B]">¡Ganaste un cofre! Tócalo {TAPS} veces para abrirlo</p>
            <motion.p
              key={shown}
              initial={{ opacity: 0, y: -6, scale: 0.8 }}
              animate={{ opacity: taps > 0 ? 1 : 0, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}
              className="mt-1 h-5 text-xs font-extrabold uppercase tracking-wide"
              style={{ color: info.dark }}
            >
              {taps > 0 && CHEST_INFO[shown].name}
            </motion.p>
            <motion.button
              type="button"
              onClick={tap}
              animate={shake}
              whileTap={{ scale: 0.92 }}
              className="relative mt-1"
              aria-label={`Tocar el cofre (${taps} de ${TAPS})`}
            >
              <ChestSvg cracks={taps} color={info.color} dark={info.dark} />
            </motion.button>
            {/* Circulitos: uno por toque, se rellenan con el color de la categoría de ese toque */}
            <div className="mt-2 flex gap-2.5" aria-hidden>
              {Array.from({ length: TAPS }).map((_, i) => {
                const filled = i < taps
                const c = CHEST_INFO[tierAt(i + 1)]
                return (
                  <motion.span
                    key={i}
                    className="h-4 w-4 rounded-full border-2"
                    animate={{
                      backgroundColor: filled ? c.color : '#FFFFFF',
                      borderColor: filled ? c.dark : '#D0D0D0',
                      scale: i === taps - 1 ? [1, 1.6, 1] : 1,
                    }}
                    transition={{ ...SMOOTH, scale: { duration: 0.35 } }}
                  />
                )
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="relative flex flex-col items-center"
            role="status"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-[-30%] -z-10"
                style={{ background: `conic-gradient(from 0deg, transparent, ${info.color}, transparent 30%, ${info.color}, transparent 60%)`, borderRadius: '50%', opacity: 0.45 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              />
              <ChestSvg open color={info.color} dark={info.dark} />
            </div>
            <p className="mt-1 text-xs font-extrabold uppercase tracking-wide" style={{ color: info.dark }}>
              Cofre {info.name.toLowerCase()}
            </p>
            <ul className="mt-2 space-y-1 font-extrabold text-[#4B4B4B]">
              <li>+{result.gems} 💎</li>
              {result.fuerza > 0 && <li>+{result.fuerza} de fuerza ⚡</li>}
              {result.fullFuerza && <li>🔋 ¡Recarga completa de fuerza!</li>}
              {result.plan && <li>🎁 ¡Plan {PLANS[result.plan].name} gratis por {CHEST_PLAN_DAYS} días!</li>}
              {result.tile && <li>🧩 ¡Pieza de rompecabezas {info.name.toLowerCase()}!</li>}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/** Mezcla un color con blanco (t = 0 igual, t = 1 blanco) */
function lighten(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c: number) => Math.round(c + (255 - c) * t)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(mix)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

/** Cofre de estilo plano: caja cuadrada, tapa redondeada, dos franjas claras y cerradura grande. Toma el color de la categoría. */
function ChestSvg({ cracks = 0, open = false, color, dark }: { cracks?: number; open?: boolean; color: string; dark: string }) {
  const light = lighten(color, 0.45)
  const lighter = lighten(color, 0.7)
  const T = { initial: false, transition: SMOOTH } as const
  return (
    <svg width="130" height="136" viewBox="0 -26 130 136" aria-hidden>
      <ellipse cx="65" cy="104" rx="48" ry="5" fill="#000" opacity="0.14" />
      {/* caja */}
      <motion.rect x="16" y="54" width="98" height="46" rx="7" strokeWidth="3" {...T} animate={{ fill: color, stroke: dark }} />
      {/* franjas claras de la caja */}
      <motion.rect x="28" y="56" width="10" height="42" {...T} animate={{ fill: light }} />
      <motion.rect x="92" y="56" width="10" height="42" {...T} animate={{ fill: light }} />
      {/* sombra bajo la tapa */}
      <motion.rect x="18" y="56" width="94" height="5" opacity="0.35" {...T} animate={{ fill: dark }} />
      {/* tapa */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
        animate={open ? { rotate: -32, y: -16 } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      >
        <motion.path d="M16 56 V32 Q16 20 28 20 H102 Q114 20 114 32 V56 Z" strokeWidth="3" strokeLinejoin="round" {...T} animate={{ fill: color, stroke: dark }} />
        {/* cara de arriba, más clara */}
        <motion.path d="M20 34 Q20 24 30 24 H100 Q110 24 110 34 Z" {...T} animate={{ fill: lighter }} />
        <motion.rect x="28" y="22" width="10" height="34" {...T} animate={{ fill: light }} />
        <motion.rect x="92" y="22" width="10" height="34" {...T} animate={{ fill: light }} />
      </motion.g>
      {/* cerradura */}
      {!open && (
        <g>
          <motion.rect x="54" y="44" width="22" height="24" rx="5" strokeWidth="3" {...T} animate={{ fill: lighter, stroke: dark }} />
          <motion.circle cx="65" cy="53" r="3.5" {...T} animate={{ fill: dark }} />
          <motion.rect x="63.5" y="54" width="3" height="8" rx="1.5" {...T} animate={{ fill: dark }} />
        </g>
      )}
      {open && <path d="M30 52 L14 6 M52 48 L46 2 M78 48 L84 2 M100 52 L116 6" stroke={lighter} strokeWidth="5" strokeLinecap="round" opacity="0.8" />}
      {/* grietas de luz: una por toque */}
      {!open &&
        ['M44 66 L50 74 L46 82', 'M84 64 L80 72 L86 80', 'M46 30 L52 38 L48 46', 'M84 28 L78 36 L84 44', 'M20 80 L26 86 L22 94']
          .slice(0, cracks)
          .map((d) => <path key={d} d={d} stroke="#FFFBE0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  )
}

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
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/** Dibujo del cofre: la madera toma el color de la categoría (con transición suave) */
function ChestSvg({ cracks = 0, open = false, color, dark }: { cracks?: number; open?: boolean; color: string; dark: string }) {
  const paint = { fill: color, stroke: dark }
  return (
    <svg width="130" height="136" viewBox="0 -26 130 136" aria-hidden>
      <ellipse cx="65" cy="104" rx="46" ry="5" fill="#000" opacity="0.12" />
      {/* caja */}
      <motion.rect x="18" y="50" width="94" height="50" rx="8" strokeWidth="3" initial={false} animate={paint} transition={SMOOTH} />
      <motion.rect x="18" y="64" width="94" height="6" opacity="0.5" initial={false} animate={{ fill: dark }} transition={SMOOTH} />
      <rect x="57" y="50" width="16" height="50" fill="#FFC800" stroke="#C99A00" strokeWidth="2" />
      {/* tapa */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
        animate={open ? { rotate: -35, y: -14 } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      >
        <motion.path d="M18 52 Q18 18 65 18 Q112 18 112 52 Z" strokeWidth="3" strokeLinejoin="round" initial={false} animate={paint} transition={SMOOTH} />
        <rect x="57" y="18" width="16" height="34" fill="#FFC800" stroke="#C99A00" strokeWidth="2" />
      </motion.g>
      {/* brillo */}
      <path d="M28 56 L28 92" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.35" />
      {!open && (
        <g>
          <rect x="58" y="46" width="14" height="14" rx="3" fill="#FFE27A" stroke="#C99A00" strokeWidth="2" />
          <circle cx="65" cy="52" r="2.5" fill="#7A4A1E" />
        </g>
      )}
      {open && <path d="M28 50 L10 4 M50 46 L44 0 M80 46 L86 0 M102 50 L120 4" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.7" />}
      {/* grietas de luz: una por toque */}
      {!open &&
        ['M30 60 L38 68 L34 76', 'M96 58 L90 66 L98 74', 'M40 30 L48 38 L44 46', 'M88 28 L82 38 L90 44', 'M24 84 L34 88 L30 96']
          .slice(0, cracks)
          .map((d) => <path key={d} d={d} stroke="#FFF6C2" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  )
}

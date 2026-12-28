import confetti from 'canvas-confetti'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { useRef, useState } from 'react'
import { sounds } from '../../lib/sounds'
import { CHEST_INFO, CHEST_PLAN_DAYS, type ChestResult, PLANS, rollChest, useProgress } from '../../store/useProgress'

const TAPS = 5

/** Cofre del final de la lección: se abre con 5 toques y en el último se ve qué categoría salió. */
export function ChestOpener({ onOpened }: { onOpened?: (c: ChestResult) => void }) {
  const { openChest } = useProgress()
  const [taps, setTaps] = useState(0)
  const [result, setResult] = useState<ChestResult | null>(null)
  // El cofre se tira al primer toque; el color se va asomando por las grietas
  const rolled = useRef<ChestResult | null>(null)
  const shake = useAnimationControls()
  const info = rolled.current ? CHEST_INFO[rolled.current.tier] : null
  const glow = info && taps >= 3 ? info.color : '#FFE08A'

  const tap = () => {
    if (result) return
    if (!rolled.current) rolled.current = rollChest()
    const n = taps + 1
    setTaps(n)
    shake.start({ rotate: [0, -8 - n * 2, 8 + n * 2, -4, 0], scale: [1, 1.06 + n * 0.02, 1], transition: { duration: 0.35 } })
    if (n < TAPS) {
      sounds.correct()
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
    <div className="mt-6 w-full rounded-2xl border-2 border-[#E5E5E5] p-4">
      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div key="closed" exit={{ opacity: 0, scale: 0.9 }} className="flex flex-col items-center">
            <p className="font-extrabold text-[#4B4B4B]">¡Ganaste un cofre! Tócalo {TAPS} veces para abrirlo</p>
            <motion.button
              type="button"
              onClick={tap}
              animate={shake}
              whileTap={{ scale: 0.92 }}
              className="relative mt-2"
              aria-label={`Tocar el cofre (${taps} de ${TAPS})`}
            >
              {taps > 0 && (
                <motion.span
                  className="absolute inset-0 -z-10 rounded-full blur-xl"
                  style={{ background: glow }}
                  animate={{ opacity: [0.3, 0.3 + taps * 0.12, 0.3], scale: [1, 1.1 + taps * 0.05, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
              <ChestSvg cracks={taps} glow={glow} />
            </motion.button>
            <div className="mt-2 flex gap-2" aria-hidden>
              {Array.from({ length: TAPS }).map((_, i) => (
                <motion.span
                  key={i}
                  className="h-3 w-3 rounded-full"
                  animate={{ backgroundColor: i < taps ? glow : '#E5E5E5', scale: i === taps - 1 ? [1, 1.5, 1] : 1 }}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            className="flex flex-col items-center"
            role="status"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-[-30%] -z-10"
                style={{ background: `conic-gradient(from 0deg, transparent, ${CHEST_INFO[result.tier].color}, transparent 30%, ${CHEST_INFO[result.tier].color}, transparent 60%)`, borderRadius: '50%', opacity: 0.45 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              />
              <ChestSvg open color={CHEST_INFO[result.tier].color} dark={CHEST_INFO[result.tier].dark} />
            </div>
            <p className="mt-1 text-xs font-extrabold uppercase tracking-wide" style={{ color: CHEST_INFO[result.tier].dark }}>
              Cofre {CHEST_INFO[result.tier].name.toLowerCase()}
            </p>
            <ul className="mt-2 space-y-1 font-extrabold text-[#4B4B4B]">
              <li>+{result.gems} 💎</li>
              {result.fuerza > 0 && <li>+{result.fuerza} de fuerza ⚡</li>}
              {result.fullFuerza && <li>🔋 ¡Recarga completa de fuerza!</li>}
              {result.plan && (
                <li>
                  🎁 ¡Plan {PLANS[result.plan].name} gratis por {CHEST_PLAN_DAYS} días!
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Dibujo del cofre: cerrado con grietas de luz, o abierto con el color de su categoría */
function ChestSvg({ cracks = 0, glow = '#FFE08A', open = false, color = '#8B5E34', dark = '#5C3B1E' }: { cracks?: number; glow?: string; open?: boolean; color?: string; dark?: string }) {
  const wood = open ? color : '#B7793C'
  const woodDark = open ? dark : '#7A4A1E'
  return (
    <svg width="130" height="136" viewBox="0 -26 130 136" aria-hidden>
      <ellipse cx="65" cy="104" rx="46" ry="5" fill="#000" opacity="0.12" />
      {/* caja */}
      <rect x="18" y="50" width="94" height="50" rx="8" fill={wood} stroke={woodDark} strokeWidth="3" />
      <rect x="18" y="64" width="94" height="6" fill={woodDark} opacity="0.5" />
      <rect x="57" y="50" width="16" height="50" fill="#FFC800" stroke="#C99A00" strokeWidth="2" />
      {/* tapa */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
        animate={open ? { rotate: -35, y: -14 } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      >
        <path d="M18 52 Q18 18 65 18 Q112 18 112 52 Z" fill={wood} stroke={woodDark} strokeWidth="3" strokeLinejoin="round" />
        <rect x="57" y="18" width="16" height="34" fill="#FFC800" stroke="#C99A00" strokeWidth="2" />
      </motion.g>
      {/* cerradura */}
      {!open && (
        <g>
          <rect x="58" y="46" width="14" height="14" rx="3" fill="#FFE27A" stroke="#C99A00" strokeWidth="2" />
          <circle cx="65" cy="52" r="2.5" fill="#7A4A1E" />
        </g>
      )}
      {/* luz que sale del cofre abierto */}
      {open && <path d="M28 50 L10 4 M50 46 L44 0 M80 46 L86 0 M102 50 L120 4" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.7" />}
      {/* grietas de luz: una por toque */}
      {!open &&
        [
          'M30 60 L38 68 L34 76',
          'M96 58 L90 66 L98 74',
          'M40 30 L48 38 L44 46',
          'M88 28 L82 38 L90 44',
          'M24 84 L34 88 L30 96',
        ]
          .slice(0, cracks)
          .map((d) => <path key={d} d={d} stroke={glow} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  )
}

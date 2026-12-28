import confetti from 'canvas-confetti'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { sounds } from '../../lib/sounds'
import { CHEST_INFO, CHEST_PLAN_DAYS, CHEST_TIERS, type ChestResult, type ChestTier, PLANS, rollChest, useProgress } from '../../store/useProgress'

const TAPS = 5
/** Transición suave de colores */
const SMOOTH = { duration: 0.6, ease: 'easeInOut' } as const

/** Mezcla un color con blanco (t > 0) o con negro (t < 0) */
function shade(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c: number) => Math.round(t >= 0 ? c + (255 - c) * t : c * (1 + t))
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(mix)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

/** Colores de la pantalla del cofre para cada categoría */
function look(tier: ChestTier) {
  const { color, dark } = CHEST_INFO[tier]
  const gold = tier === 'legendario'
  return {
    bg: shade(color, 0.12),
    wood: dark,
    plank: shade(dark, -0.18),
    // El legendario es dorado: su marco va en naranja para que se vea
    trim: gold ? '#FF9F1A' : '#FFC800',
    trimLight: gold ? '#FFC266' : '#FBE36F',
    trimDark: gold ? '#E07B00' : '#E8A800',
  }
}

/**
 * Cofre que sale cada 2 lecciones nuevas. Se abre en pantalla completa con 5 toques:
 * con cada toque el cofre sube de categoría (marrón → verde → azul → morado → amarillo) hasta la que tocó,
 * el fondo cambia de color suavemente y se rellena un circulito.
 */
export function ChestOpener({ onOpened }: { onOpened?: (c: ChestResult) => void }) {
  const { openChest } = useProgress()
  const [taps, setTaps] = useState(0)
  const [result, setResult] = useState<ChestResult | null>(null)
  const [closed, setClosed] = useState(false)
  const rolled = useRef<ChestResult | null>(null)
  const shake = useAnimationControls()

  const tierAt = (n: number): ChestTier => {
    if (!rolled.current || n === 0) return 'comun'
    return CHEST_TIERS[Math.min(n - 1, CHEST_TIERS.indexOf(rolled.current.tier))]
  }
  const shown = result ? result.tier : tierAt(taps)
  const L = look(shown)
  const info = CHEST_INFO[shown]

  const tap = () => {
    if (result) return
    if (!rolled.current) rolled.current = rollChest()
    const n = taps + 1
    const up = n > 1 && tierAt(n) !== tierAt(taps)
    setTaps(n)
    shake.start({
      rotate: [0, -5 - n * 2, 5 + n * 2, -3, 0],
      scale: up ? [1, 1.22, 0.94, 1.04, 1] : [1, 1.05 + n * 0.015, 1],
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
    confetti({ particleCount: big ? 240 : 100, spread: big ? 130 : 90, origin: { y: 0.45 }, colors: ['#FFFFFF', '#FFC800', CHEST_INFO[c.tier].color], zIndex: 1000 })
  }

  const finish = () => {
    setClosed(true)
    if (result) onOpened?.(result)
  }

  // Después de abrirlo, en el resumen queda una tarjeta con el premio
  if (closed && result)
    return (
      <div className="mt-6 w-full rounded-2xl border-2 p-3 text-center" style={{ borderColor: info.color, background: `${info.color}1f` }}>
        <p className="text-xs font-extrabold uppercase tracking-wide" style={{ color: info.dark }}>
          Cofre {info.name.toLowerCase()}
        </p>
        <RewardList result={result} />
      </div>
    )

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[60] flex select-none flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, backgroundColor: L.bg }}
      transition={SMOOTH}
      onClick={tap}
      role="dialog"
      aria-modal="true"
      aria-label={result ? `Cofre ${info.name}` : `Cofre: tócalo ${TAPS} veces para abrirlo`}
    >
      <Sparkles />
      <AnimatePresence mode="wait">
        <motion.h2
          key={taps > 0 || result ? shown : 'cofre'}
          initial={{ opacity: 0, y: -12, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="text-5xl font-black uppercase tracking-wide text-white"
          style={{ textShadow: `0 3px 0 ${shade(info.dark, -0.2)}55` }}
        >
          {taps > 0 || result ? info.name : 'Cofre'}
        </motion.h2>
      </AnimatePresence>

      <motion.div animate={shake} className="relative mt-10">
        {result && (
          <motion.div
            className="absolute inset-[-35%] -z-10 rounded-full"
            style={{ background: `conic-gradient(from 0deg, transparent, #ffffff88, transparent 25%, #ffffff88, transparent 50%, #ffffff88, transparent 75%)` }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
        )}
        <BigChest open={!!result} cracks={taps} {...L} />
      </motion.div>

      {!result ? (
        <>
          <div className="mt-8 flex gap-3" aria-hidden>
            {Array.from({ length: TAPS }).map((_, i) => {
              const filled = i < taps
              const c = CHEST_INFO[tierAt(i + 1)]
              return (
                <motion.span
                  key={i}
                  className="h-5 w-5 rounded-full border-[3px]"
                  animate={{ backgroundColor: filled ? c.color : 'rgba(255,255,255,0.25)', borderColor: filled ? '#FFFFFF' : 'rgba(255,255,255,0.6)', scale: i === taps - 1 ? [1, 1.6, 1] : 1 }}
                  transition={{ ...SMOOTH, scale: { duration: 0.35 } }}
                />
              )
            })}
          </div>
          <motion.p
            className="mt-10 text-3xl font-extrabold text-white"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            {taps === 0 ? '¡Pulsa para abrir!' : `¡${TAPS - taps} más!`}
          </motion.p>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 w-full max-w-sm">
          <div className="rounded-3xl bg-white/20 p-4 text-white">
            <RewardList result={result} light />
          </div>
          <button
            type="button"
            autoFocus
            onClick={(e) => {
              e.stopPropagation()
              finish()
            }}
            className="mt-8 w-full rounded-2xl border-b-4 bg-white py-4 text-lg font-extrabold uppercase tracking-wide"
            style={{ color: info.dark, borderColor: shade(info.color, -0.25) }}
          >
            Continuar
          </button>
        </motion.div>
      )}
    </motion.div>,
    document.body,
  )
}

function RewardList({ result, light = false }: { result: ChestResult; light?: boolean }) {
  return (
    <ul className={`space-y-1 text-lg font-extrabold ${light ? 'text-white' : 'text-[#4B4B4B]'}`}>
      <li>+{result.gems} 💎</li>
      {result.fuerza > 0 && <li>+{result.fuerza} de fuerza ⚡</li>}
      {result.fullFuerza && <li>🔋 ¡Recarga completa de fuerza!</li>}
      {result.plan && <li>🎁 ¡Plan {PLANS[result.plan].name} gratis por {CHEST_PLAN_DAYS} días!</li>}
      {result.tile && <li>🧩 ¡Pieza de rompecabezas {CHEST_INFO[result.tier].name.toLowerCase()}!</li>}
    </ul>
  )
}

/** Destellos que parpadean alrededor del cofre */
function Sparkles() {
  const stars = [
    { x: '14%', y: '42%', s: 34, d: 0 },
    { x: '82%', y: '37%', s: 26, d: 0.5 },
    { x: '78%', y: '56%', s: 30, d: 1 },
    { x: '22%', y: '62%', s: 20, d: 1.4 },
  ]
  return (
    <>
      {stars.map((st, i) => (
        <motion.svg
          key={i}
          width={st.s}
          height={st.s}
          viewBox="0 0 20 20"
          className="pointer-events-none absolute"
          style={{ left: st.x, top: st.y }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.15, 0.8] }}
          transition={{ duration: 2, repeat: Infinity, delay: st.d }}
          aria-hidden
        >
          <path d="M10 0 Q11.5 8.5 20 10 Q11.5 11.5 10 20 Q8.5 11.5 0 10 Q8.5 8.5 10 0 Z" fill="#FFFFFF" opacity="0.85" />
        </motion.svg>
      ))}
      <motion.span className="pointer-events-none absolute h-3 w-3 rounded-full bg-white/80" style={{ left: '84%', top: '47%' }} animate={{ y: [0, -8, 0] }} transition={{ duration: 2.2, repeat: Infinity }} />
    </>
  )
}

/** Cofre grande: marco dorado, tablones del color de la categoría y cerradura en el centro */
function BigChest({ open, cracks, wood, plank, trim, trimLight, trimDark }: { open: boolean; cracks: number; wood: string; plank: string; trim: string; trimLight: string; trimDark: string }) {
  const T = { initial: false, transition: SMOOTH } as const
  return (
    <svg width="260" height="220" viewBox="0 -30 260 220" aria-hidden>
      {/* sombra */}
      <motion.rect x="34" y="150" width="192" height="30" rx="14" opacity="0.35" {...T} animate={{ fill: plank }} />
      {/* base dorada */}
      <motion.path d="M40 112 L60 170 Q64 178 74 178 H100 Q112 172 130 172 Q148 172 160 178 H186 Q196 178 200 170 L220 112 Z" {...T} animate={{ fill: trim }} />
      {/* caja de tablones */}
      <motion.path d="M58 112 L72 156 Q75 164 84 164 H176 Q185 164 188 156 L202 112 Z" {...T} animate={{ fill: wood }} />
      <motion.rect x="66" y="132" width="128" height="4" {...T} animate={{ fill: plank }} />
      {/* tapa */}
      <motion.g style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} animate={open ? { y: -34, rotate: -8 } : { y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 180, damping: 11 }}>
        {/* tablones de la tapa */}
        <motion.path d="M70 26 Q100 18 130 18 Q160 18 190 26 Q206 60 210 100 H50 Q54 60 70 26 Z" {...T} animate={{ fill: wood }} />
        <motion.rect x="56" y="50" width="148" height="5" {...T} animate={{ fill: plank }} />
        <motion.rect x="52" y="74" width="156" height="5" {...T} animate={{ fill: plank }} />
        {/* bandas doradas a los lados */}
        <motion.path d="M48 100 Q50 52 74 18 L96 18 Q80 50 74 100 Z" {...T} animate={{ fill: trimLight }} />
        <motion.path d="M212 100 Q210 52 186 18 L164 18 Q180 50 186 100 Z" {...T} animate={{ fill: trimLight }} />
        {/* correa central */}
        <motion.rect x="116" y="12" width="28" height="36" rx="9" {...T} animate={{ fill: trimLight }} />
        <motion.rect x="116" y="38" width="28" height="12" rx="6" {...T} animate={{ fill: trim }} />
        {/* borde dorado de la tapa */}
        <motion.rect x="30" y="96" width="200" height="30" rx="14" {...T} animate={{ fill: trim }} />
        <motion.rect x="58" y="96" width="144" height="8" rx="3" {...T} animate={{ fill: trimLight }} />
      </motion.g>
      {/* cerradura (sin dibujo: un ojo de cerradura) */}
      {!open && (
        <g>
          <motion.circle cx="130" cy="114" r="24" {...T} animate={{ fill: trimDark }} />
          <motion.circle cx="130" cy="112" r="21" {...T} animate={{ fill: trim }} />
          <circle cx="130" cy="106" r="7" fill="#FFFFFF" />
          <path d="M125 109 L135 109 L138 126 L122 126 Z" fill="#FFFFFF" />
        </g>
      )}
      {/* luz que sale al abrirlo */}
      {open && (
        <g opacity="0.9">
          <ellipse cx="130" cy="104" rx="70" ry="14" fill="#FFFBE0" />
          <path d="M80 100 L56 20 M110 98 L102 6 M150 98 L158 6 M180 100 L204 20" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
      {/* grietas de luz: una por toque */}
      {!open &&
        ['M80 140 L90 150 L84 158', 'M180 138 L172 148 L178 156', 'M92 40 L100 52 L94 62', 'M170 40 L162 52 L168 62', 'M60 112 L70 120']
          .slice(0, cracks)
          .map((d) => <path key={d} d={d} stroke="#FFFBE0" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  )
}

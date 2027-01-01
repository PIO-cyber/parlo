import { motion } from 'framer-motion'
import { useId } from 'react'

export type PabliPose = 'idle' | 'happy' | 'sad' | 'talk'

/**
 * Pabli, el búho azul que acompaña a Kiko. Siempre está un poco aburrido:
 * párpados a media asta, boca plana y algún bostezo de vez en cuando.
 * Lleva la misma textura que Kiko (plumaje con degradado, barriga clara,
 * ojos grandes con brillo y mejillas sonrosadas), pero en azul y más pequeño.
 */
export function Pabli({ size = 60, pose = 'idle', className = '' }: { size?: number; pose?: PabliPose; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const happy = pose === 'happy'
  const sad = pose === 'sad'
  // cuánto tapan los párpados el ojo: aburrido de normal, un poco menos si algo le gusta, más si está triste
  const lid = happy ? 4 : sad ? 9 : 7
  const feathers = `url(#pabli-feathers-${uid})`
  const belly = `url(#pabli-belly-${uid})`

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 -10 100 110"
      className={className}
      role="img"
      aria-label="Pabli, el búho"
      // se balancea despacio, sin ganas; cuando está contento da un saltito (uno, no más)
      animate={happy ? { y: [0, -5, 0, 0] } : sad ? { rotate: [0, -2, 0] } : { rotate: [-2, 2, -2] }}
      transition={{ duration: happy ? 1.6 : 4.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id={`pabli-feathers-${uid}`} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#5BB8FF" />
          <stop offset="1" stopColor="#1E6FD9" />
        </radialGradient>
        <linearGradient id={`pabli-belly-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5FAFF" />
          <stop offset="1" stopColor="#D3E8FF" />
        </linearGradient>
      </defs>

      {/* sombra */}
      <ellipse cx="50" cy="96" rx="22" ry="4" fill="#000" opacity="0.12" />

      {/* cuerpo */}
      <ellipse cx="50" cy="66" rx="25" ry="26" fill={feathers} stroke="#134A94" strokeWidth="2.5" />
      {/* barriga clara con plumitas */}
      <ellipse cx="50" cy="70" rx="15" ry="18" fill={belly} />
      <g stroke="#9CC6F2" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M43 64 Q45 66.5 47 64 M53 64 Q55 66.5 57 64" />
        <path d="M46 71 Q48 73.5 50 71 Q52 73.5 54 71" />
        <path d="M43 78 Q45 80.5 47 78 M53 78 Q55 80.5 57 78" />
      </g>

      {/* alas: cuelgan sin ganas; solo aletea (poquito) cuando está contento */}
      {[false, true].map((right) => (
        <motion.g
          key={String(right)}
          style={{ originX: right ? '73px' : '27px', originY: '56px' }}
          animate={happy ? { rotate: [0, right ? 14 : -14, 0] } : { rotate: 0 }}
          transition={{ duration: 0.5, repeat: happy ? Infinity : 0, repeatDelay: 1 }}
        >
          <g transform={right ? 'translate(100 0) scale(-1 1)' : undefined}>
            <path d="M28 54 C18 62 18 80 28 86 C30 76 31 64 34 57 Z" fill="#1A5FBF" stroke="#134A94" strokeWidth="2" strokeLinejoin="round" />
            <path d="M24 70 Q26 73 28 70 M24 77 Q26 80 28 77" stroke="#5BB8FF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </g>
        </motion.g>
      ))}

      {/* orejitas de búho (penachos) */}
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(100 0) scale(-1 1)' : undefined}>
          <path d="M28 24 L25 4 L42 17 Z" fill={feathers} stroke="#134A94" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M29 19 L28 10 L36 16 Z" fill="#134A94" opacity="0.45" />
        </g>
      ))}

      {/* cabeza */}
      <ellipse cx="50" cy="32" rx="25" ry="21" fill={feathers} stroke="#134A94" strokeWidth="2.5" />
      {/* antifaz claro alrededor de los ojos */}
      <ellipse cx="40" cy="32" rx="11" ry="11" fill={belly} />
      <ellipse cx="60" cy="32" rx="11" ry="11" fill={belly} />

      {/* ojos grandes con brillo, como los de Kiko, pero color ámbar de búho */}
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={{ scaleY: [1, 1, 0.1, 1] }}
        transition={{ duration: 5, times: [0, 0.9, 0.95, 1], repeat: Infinity }}
      >
        {[40, 60].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="32" r="8" fill="white" stroke="#2B2B2B" strokeWidth="1.4" />
            <circle cx={cx + 0.5} cy={sad ? 34 : 33.5} r="5.6" fill="#FFB020" />
            <circle cx={cx + 0.5} cy={sad ? 34 : 33.5} r="3.2" fill="#2B2B2B" />
            <circle cx={cx + 2} cy="32.5" r="1.4" fill="white" />
          </g>
        ))}
      </motion.g>
      {/* párpados caídos: la clave de su cara de aburrido */}
      {[40, 60].map((cx) => (
        <g key={cx}>
          <path
            d={`M${cx - 8.6} 32 A8.6 8.6 0 0 1 ${cx + 8.6} 32 L${cx + 8.6} ${24 + lid} Q${cx} ${26 + lid} ${cx - 8.6} ${24 + lid} Z`}
            fill={feathers}
          />
          <path d={`M${cx - 8.6} ${24 + lid} Q${cx} ${26 + lid} ${cx + 8.6} ${24 + lid}`} stroke="#134A94" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* cejas: planas, o caídas si está triste */}
      <g stroke="#134A94" strokeWidth="2.2" strokeLinecap="round" fill="none">
        {sad ? (
          <path d="M32 19 L45 22 M68 19 L55 22" />
        ) : (
          <path d="M33 20 L46 20.5 M67 20 L54 20.5" />
        )}
      </g>

      {/* mejillas sonrosadas, como Kiko */}
      <ellipse cx="33" cy="43" rx="4" ry="2.4" fill="#FF8FA3" opacity="0.55" />
      <ellipse cx="67" cy="43" rx="4" ry="2.4" fill="#FF8FA3" opacity="0.55" />

      {/* pico */}
      <path d="M45.5 39 Q50 37 54.5 39 L50 47 Z" fill="#FFC800" stroke="#C99A00" strokeWidth="1.6" strokeLinejoin="round" />
      {/* boca bajo el pico: plana de aburrido, bosteza de vez en cuando, se mueve al hablar */}
      {pose === 'talk' ? (
        <motion.ellipse
          cx="50"
          cy="49.5"
          rx="3"
          fill="#7A1F2B"
          animate={{ ry: [0.8, 2.6, 1, 2.2, 0.8] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        />
      ) : happy ? (
        <path d="M46 49 Q50 51 54 49" stroke="#2B2B2B" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      ) : sad ? (
        <path d="M46 51 Q50 48.5 54 51" stroke="#2B2B2B" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      ) : (
        <motion.ellipse
          cx="50"
          cy="50"
          rx="3.4"
          fill="#7A1F2B"
          animate={{ ry: [0.6, 0.6, 3.6, 3.6, 0.6] }}
          transition={{ duration: 7, times: [0, 0.8, 0.86, 0.94, 1], repeat: Infinity }}
        />
      )}

      {/* patas */}
      <path d="M43 90 L40 95 M43 90 L43 96 M43 90 L46 95 M57 90 L54 95 M57 90 L57 96 M57 90 L60 95" stroke="#E0A000" strokeWidth="2.6" strokeLinecap="round" />
    </motion.svg>
  )
}

/** Pabli con un globo de texto */
export function PabliSays({ text, pose = 'talk', size = 56, className = '' }: { text: string; pose?: PabliPose; size?: number; className?: string }) {
  return (
    <motion.div
      className={`flex items-end gap-2 ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Pabli size={size} pose={pose} className="shrink-0" />
      <div className="relative mb-4 rounded-2xl border-2 border-[#E5E5E5] bg-white px-3 py-2 text-left text-sm font-extrabold text-[#4B4B4B] shadow-sm">
        <span className="absolute -left-2 bottom-3 h-3 w-3 rotate-45 border-b-2 border-l-2 border-[#E5E5E5] bg-white" />
        {text}
      </div>
    </motion.div>
  )
}

/** Frases de Pabli: siempre un poco aburrido, aunque en el fondo se alegra */
const BORED_WIN = ['Bien. Supongo.', 'Otra lección. Qué emoción… 🥱', 'Mmm, no estuvo mal.', 'Vale, sí, lo hiciste bien. ¿Ya podemos dormir?', 'Aplaudiría, pero me da pereza.']
const BORED_LOSE = ['Bueno… mañana será.', 'Pasa. A mí me pasa todo el rato.', 'Tranqui, yo tampoco me esfuerzo.', 'Zzz… ¿Ya acabó? Otra vez, anda.']
const pick = (list: string[], seed: number) => list[Math.abs(seed) % list.length]
export const pabliWin = (seed: number) => pick(BORED_WIN, seed)
export const pabliLose = (seed: number) => pick(BORED_LOSE, seed)

import { motion } from 'framer-motion'

export type ZaviPose = 'idle' | 'happy' | 'sad' | 'talk'

/** Gorrito de Zavi a juego con el traje de Kiko */
function ZaviHat({ outfit }: { outfit?: string | null }) {
  switch (outfit) {
    case 'miner':
      return (
        <g>
          <path d="M31 21 Q50 1 69 21 Z" fill="#FFC800" stroke="#D9A400" strokeWidth="1.8" />
          <rect x="29" y="19" width="42" height="4" rx="2" fill="#E5B000" />
          <rect x="45" y="8" width="10" height="7" rx="2" fill="#3C3C3C" />
          <circle cx="50" cy="11.5" r="2.6" fill="#FFF9D6" />
        </g>
      )
    case 'explorer':
      return (
        <g>
          <path d="M33 20 Q50 0 67 20 Z" fill="#E8C98E" stroke="#B08A4E" strokeWidth="1.8" />
          <ellipse cx="50" cy="20" rx="24" ry="4.5" fill="#D9B77E" stroke="#B08A4E" strokeWidth="1.8" />
          <rect x="36" y="15" width="28" height="3.5" fill="#8B5E34" />
        </g>
      )
    case 'pirate':
      return (
        <g>
          <path d="M26 20 Q32 2 50 6 Q68 2 74 20 Q50 13 26 20 Z" fill="#2B2B2B" stroke="#111" strokeWidth="1.6" />
          <path d="M28 19 Q50 12 72 19" stroke="#FFC800" strokeWidth="2" fill="none" />
          <circle cx="50" cy="11" r="3.2" fill="#fff" />
          <path d="M45 15 L55 9 M45 9 L55 15" stroke="#fff" strokeWidth="1.4" />
        </g>
      )
    case 'chef':
      return (
        <g>
          <rect x="38" y="12" width="24" height="9" rx="2" fill="#fff" stroke="#D0D0D0" strokeWidth="1.6" />
          <circle cx="41" cy="8" r="6" fill="#fff" stroke="#D0D0D0" strokeWidth="1.6" />
          <circle cx="50" cy="5" r="7" fill="#fff" stroke="#D0D0D0" strokeWidth="1.6" />
          <circle cx="59" cy="8" r="6" fill="#fff" stroke="#D0D0D0" strokeWidth="1.6" />
        </g>
      )
    case 'detective':
      return (
        <g>
          <path d="M32 21 Q34 6 50 6 Q66 6 68 21 Z" fill="#8B5E34" stroke="#5C3B1E" strokeWidth="1.8" />
          <path d="M40 8 L42 21 M50 6 L50 21 M60 8 L58 21" stroke="#6E4726" strokeWidth="1.2" />
          <path d="M28 21 Q50 26 72 21 L70 24 Q50 29 30 24 Z" fill="#6E4726" />
          <circle cx="50" cy="6" r="2" fill="#5C3B1E" />
        </g>
      )
    case 'wizard':
      return (
        <g>
          <path d="M34 22 L52 -8 L66 22 Z" fill="#7B4FC9" stroke="#4E2F8F" strokeWidth="1.8" strokeLinejoin="round" />
          <ellipse cx="50" cy="22" rx="20" ry="3.5" fill="#6A3FB8" />
          <path d="M50 8 L51.5 11 L55 11.5 L52.5 13.5 L53 17 L50 15.2 L47 17 L47.5 13.5 L45 11.5 L48.5 11 Z" fill="#FFC800" />
        </g>
      )
    case 'hero':
      return <path d="M31 27 Q50 20 69 27 L67 33 Q58 30 50 33 Q42 30 33 33 Z" fill="#FF4B4B" stroke="#C92A2A" strokeWidth="1.6" />
    case 'knight':
      return (
        <g>
          <path d="M32 24 Q32 4 50 4 Q68 4 68 24 Z" fill="#C8CED6" stroke="#7D8794" strokeWidth="1.8" />
          <path d="M50 4 Q56 -6 64 0" stroke="#FF4B4B" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )
    default:
      return null
  }
}

/**
 * Zavi, el guacamayo que acompaña a Kiko. Dibujo propio en SVG.
 * Con `outfit` lleva un gorrito a juego con el traje de Kiko.
 */
export function Zavi({
  size = 80,
  pose = 'idle',
  outfit,
  className = '',
}: {
  size?: number
  pose?: ZaviPose
  outfit?: string | null
  className?: string
}) {
  const happy = pose === 'happy'
  const sad = pose === 'sad'
  const astronaut = outfit === 'astronaut'
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 -10 100 110"
      className={className}
      role="img"
      aria-label="Zavi, el guacamayo"
      animate={happy ? { y: [0, -8, 0], rotate: [0, -6, 6, 0] } : sad ? { rotate: [0, -3, 0] } : { y: [0, -2, 0] }}
      transition={{ duration: happy ? 0.7 : 2.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* sombra */}
      <ellipse cx="50" cy="96" rx="22" ry="4" fill="#000" opacity="0.12" />
      {/* cola: plumas largas rojas y azules */}
      <path d="M43 74 L34 99 L45 93 Z" fill="#1CB0F6" stroke="#0E7FB8" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M57 74 L66 99 L55 93 Z" fill="#1CB0F6" stroke="#0E7FB8" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M46 74 L50 100 L54 74 Z" fill="#E8262E" stroke="#A8161C" strokeWidth="1.8" strokeLinejoin="round" />
      {/* cuerpo rojo */}
      <ellipse cx="50" cy="60" rx="21" ry="24" fill="#E8262E" stroke="#A8161C" strokeWidth="2.5" />
      <ellipse cx="50" cy="64" rx="12" ry="15" fill="#FF5A4E" opacity="0.6" />
      {/* overol chiquito del traje de minero */}
      {outfit === 'miner' && (
        <g>
          <path d="M36 66 Q50 61 64 66 L67 78 Q50 88 33 78 Z" fill="#2F5D9E" stroke="#24497F" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="43" y="59" width="14" height="9" rx="2" fill="#2F5D9E" stroke="#24497F" strokeWidth="1.4" />
          <path d="M44 60 L39 45 M56 60 L61 45" stroke="#2F5D9E" strokeWidth="3" strokeLinecap="round" />
          <path d="M34.5 74 Q50 80 65.5 74" stroke="#FFE066" strokeWidth="2.2" fill="none" />
          <circle cx="44.5" cy="61" r="1.3" fill="#FFC800" />
          <circle cx="55.5" cy="61" r="1.3" fill="#FFC800" />
        </g>
      )}
      {/* alas: amarillo, verde y azul */}
      {[false, true].map((right) => (
        <motion.g
          key={String(right)}
          style={{ originX: right ? '68px' : '32px', originY: '52px' }}
          animate={happy ? { rotate: [0, right ? 25 : -25, 0] } : { rotate: 0 }}
          transition={{ duration: 0.35, repeat: happy ? Infinity : 0 }}
        >
          <g transform={right ? 'translate(100 0) scale(-1 1)' : undefined}>
            <path d="M33 50 C18 58 18 78 30 84 C29 72 30 60 36 53 Z" fill="#1E6FD9" stroke="#134A94" strokeWidth="2" strokeLinejoin="round" />
            <path d="M32 54 C24 60 22 66 23 70 C27 64 31 60 35 57 Z" fill="#FFC800" />
            <path d="M23 71 C22 76 24 80 28 82 C27 77 27 74 28 70 Z" fill="#2ECC40" />
          </g>
        </motion.g>
      ))}
      {/* cabeza roja */}
      <circle cx="50" cy="32" r="20" fill="#E8262E" stroke="#A8161C" strokeWidth="2.5" />
      {/* cara blanca alrededor de los ojos */}
      <ellipse cx="41" cy="31" rx="8.5" ry="9" fill="#FFF6EE" />
      <ellipse cx="59" cy="31" rx="8.5" ry="9" fill="#FFF6EE" />
      {/* ojos */}
      {happy ? (
        <>
          <path d="M37 31 Q41 26 45 31" stroke="#2B2B2B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M55 31 Q59 26 63 31" stroke="#2B2B2B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="42" cy={sad ? 32 : 30} r="4.2" fill="#2B2B2B" />
          <circle cx="58" cy={sad ? 32 : 30} r="4.2" fill="#2B2B2B" />
          <circle cx="43.5" cy="28.5" r="1.4" fill="#fff" />
          <circle cx="59.5" cy="28.5" r="1.4" fill="#fff" />
          {sad && <path d="M35 22 L45 25 M65 22 L55 25" stroke="#A8161C" strokeWidth="2.4" strokeLinecap="round" />}
        </>
      )}
      {/* pico amarillo, grande y curvado */}
      <path d="M43 38 C43 33 57 33 57 38 C58 46 53 51 49 52 C51 47 47 43 43 38 Z" fill="#FFC800" stroke="#C99A00" strokeWidth="2" strokeLinejoin="round" />
      <motion.path
        d="M45 43 C47 47 51 47 53 43"
        stroke="#2B2B2B"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        animate={pose === 'talk' ? { d: ['M45 43 C47 47 51 47 53 43', 'M45 44 C47 51 51 51 53 44', 'M45 43 C47 47 51 47 53 43'] } : undefined}
        transition={{ duration: 0.4, repeat: Infinity }}
      />
      {/* pañuelo verde del explorador */}
      {outfit === 'explorer' && <path d="M36 47 Q50 55 64 47 L57 58 L50 52 L43 58 Z" fill="#58CC02" stroke="#3C8A00" strokeWidth="1.5" />}
      {/* gorrito a juego con el traje */}
      <ZaviHat outfit={outfit} />
      {/* casco de astronauta: burbuja transparente */}
      {astronaut && <circle cx="50" cy="32" r="26" fill="#BFE6FF" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="3" />}
      {/* patas */}
      <path d="M44 83 L42 89 M44 83 L46 89 M56 83 L54 89 M56 83 L58 89" stroke="#5B5B5B" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  )
}

/** Zavi con un globo de texto */
export function ZaviSays({ text, pose = 'talk', size = 64, outfit, className = '' }: { text: string; pose?: ZaviPose; size?: number; outfit?: string | null; className?: string }) {
  return (
    <motion.div
      className={`flex items-end gap-2 ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Zavi size={size} pose={pose} outfit={outfit} className="shrink-0" />
      <div className="relative mb-4 rounded-2xl border-2 border-[#E5E5E5] bg-white px-3 py-2 text-sm font-extrabold text-[#4B4B4B] shadow-sm">
        <span className="absolute -left-2 bottom-3 h-3 w-3 rotate-45 border-b-2 border-l-2 border-[#E5E5E5] bg-white" />
        {text}
      </div>
    </motion.div>
  )
}

const CHEERS = ['¡Cuac! ¡Muy bien!', '¡Eso es, Kiko!', '¡Cuac, cuac! ¡Perfecto!', '¡Lo repito: genial!', '¡Así se hace!']
const COMFORT = ['¡Cuac! Casi. ¡Otra vez!', 'Tranqui, se aprende fallando', 'Repítelo conmigo 🦜', '¡No pasa nada, sigue!']
const pick = (list: string[], seed: number) => list[Math.abs(seed) % list.length]
export const zaviCheer = (seed: number) => pick(CHEERS, seed)
export const zaviComfort = (seed: number) => pick(COMFORT, seed)

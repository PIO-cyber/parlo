import { motion } from 'framer-motion'

export type ZaviPose = 'idle' | 'happy' | 'sad' | 'talk'

/** Zavi, el loro que acompaña a Kiko. Dibujo propio en SVG. */
export function Zavi({ size = 80, pose = 'idle', className = '' }: { size?: number; pose?: ZaviPose; className?: string }) {
  const happy = pose === 'happy'
  const sad = pose === 'sad'
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Zavi, el loro"
      animate={happy ? { y: [0, -8, 0], rotate: [0, -6, 6, 0] } : sad ? { rotate: [0, -3, 0] } : { y: [0, -2, 0] }}
      transition={{ duration: happy ? 0.7 : 2.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* sombra */}
      <ellipse cx="50" cy="95" rx="22" ry="4" fill="#000" opacity="0.12" />
      {/* cola */}
      <path d="M44 74 L36 96 L46 92 L50 98 L54 92 L64 96 L56 74 Z" fill="#1CB0F6" stroke="#0E7FB8" strokeWidth="2" strokeLinejoin="round" />
      <path d="M47 78 L45 93 M53 78 L55 93" stroke="#FFC800" strokeWidth="3" strokeLinecap="round" />
      {/* cuerpo */}
      <ellipse cx="50" cy="60" rx="22" ry="24" fill="#2ECC40" stroke="#1E9A2C" strokeWidth="2.5" />
      <ellipse cx="50" cy="66" rx="13" ry="15" fill="#B8F28A" />
      {/* alas */}
      <motion.path
        d="M29 52 C18 60 20 76 32 80 C30 70 31 60 35 54 Z"
        fill="#FF4B4B"
        stroke="#C92A2A"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ originX: '32px', originY: '54px' }}
        animate={happy ? { rotate: [0, -25, 0] } : { rotate: 0 }}
        transition={{ duration: 0.35, repeat: happy ? Infinity : 0 }}
      />
      <motion.path
        d="M71 52 C82 60 80 76 68 80 C70 70 69 60 65 54 Z"
        fill="#FF4B4B"
        stroke="#C92A2A"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ originX: '68px', originY: '54px' }}
        animate={happy ? { rotate: [0, 25, 0] } : { rotate: 0 }}
        transition={{ duration: 0.35, repeat: happy ? Infinity : 0 }}
      />
      {/* cabeza */}
      <circle cx="50" cy="32" r="20" fill="#2ECC40" stroke="#1E9A2C" strokeWidth="2.5" />
      {/* cresta */}
      <path d="M44 14 C42 4 50 2 50 12 C52 2 60 4 56 14" fill="#FFC800" stroke="#D9A400" strokeWidth="2" strokeLinejoin="round" />
      {/* mejillas */}
      <circle cx="36" cy="38" r="4" fill="#FF9EB5" opacity="0.7" />
      <circle cx="64" cy="38" r="4" fill="#FF9EB5" opacity="0.7" />
      {/* ojos */}
      <circle cx="42" cy="29" r="6.5" fill="#fff" />
      <circle cx="58" cy="29" r="6.5" fill="#fff" />
      {happy ? (
        <>
          <path d="M38 30 Q42 25 46 30" stroke="#4B4B4B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M54 30 Q58 25 62 30" stroke="#4B4B4B" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={sad ? 42 : 43} cy={sad ? 31 : 29} r="3.2" fill="#4B4B4B" />
          <circle cx={sad ? 58 : 59} cy={sad ? 31 : 29} r="3.2" fill="#4B4B4B" />
          <circle cx="44" cy="27.5" r="1.1" fill="#fff" />
          <circle cx="60" cy="27.5" r="1.1" fill="#fff" />
          {sad && <path d="M36 22 L46 24 M64 22 L54 24" stroke="#1E9A2C" strokeWidth="2.4" strokeLinecap="round" />}
        </>
      )}
      {/* pico */}
      <path d="M44 37 C44 33 56 33 56 37 C56 44 50 49 48 47 C49 44 46 41 44 37 Z" fill="#FF9600" stroke="#C26F00" strokeWidth="2" strokeLinejoin="round" />
      <motion.path
        d="M46 43 C48 46 52 46 54 42"
        stroke="#C26F00"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        animate={pose === 'talk' ? { d: ['M46 43 C48 46 52 46 54 42', 'M46 44 C48 50 52 50 54 43', 'M46 43 C48 46 52 46 54 42'] } : undefined}
        transition={{ duration: 0.4, repeat: Infinity }}
      />
      {/* patas */}
      <path d="M44 83 L42 89 M44 83 L46 89 M56 83 L54 89 M56 83 L58 89" stroke="#FF9600" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  )
}

/** Zavi con un globo de texto */
export function ZaviSays({ text, pose = 'talk', size = 64, className = '' }: { text: string; pose?: ZaviPose; size?: number; className?: string }) {
  return (
    <motion.div
      className={`flex items-end gap-2 ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Zavi size={size} pose={pose} className="shrink-0" />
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

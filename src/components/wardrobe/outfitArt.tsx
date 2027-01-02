import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

// ── Dibujos de los trajes nuevos de Kiko (caja de 200×200, cabeza en 100,84) ──

const star = (x: number, y: number, r: number, fill = '#FFE066') => (
  <path d={`M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z`} fill={fill} />
)

/** Fondos */
export const EXTRA_BG: Record<string, ReactNode> = {
  miner: (
    <g>
      <rect width="200" height="200" fill="#4A3426" />
      <ellipse cx="100" cy="120" rx="76" ry="96" fill="#2A1C14" />
      {[
        [18, 30, 14],
        [170, 24, 12],
        [186, 120, 14],
        [10, 150, 12],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#5C4231" />
      ))}
      {/* vigas de madera del túnel */}
      <rect x="22" y="40" width="14" height="160" fill="#8B5E34" stroke="#5C3B1E" strokeWidth="2" />
      <rect x="164" y="40" width="14" height="160" fill="#8B5E34" stroke="#5C3B1E" strokeWidth="2" />
      <rect x="14" y="30" width="172" height="14" rx="2" fill="#A0703F" stroke="#5C3B1E" strokeWidth="2" />
      {/* farolillo colgado */}
      <path d="M48 44 v10" stroke="#3C3C3C" strokeWidth="2" />
      <motion.circle cx="48" cy="62" r="14" fill="#FFC800" opacity="0.25" animate={{ opacity: [0.15, 0.35, 0.15] }} transition={{ duration: 2.2, repeat: Infinity }} />
      <rect x="43" y="54" width="10" height="14" rx="3" fill="#FFE066" stroke="#3C3C3C" strokeWidth="2" />
      {/* vías de la vagoneta */}
      <path d="M70 200 L90 150 M130 200 L110 150" stroke="#8A96A3" strokeWidth="4" />
      {[160, 175, 190].map((y) => (
        <rect key={y} x={100 - (y - 130) * 0.9} y={y} width={(y - 130) * 1.8} height="4" fill="#6B4423" />
      ))}
      {/* gemas en la roca */}
      {[
        [150, 70, '#1CB0F6'],
        [46, 110, '#CE82FF'],
        [182, 78, '#58CC02'],
        [12, 86, '#FF4B4B'],
        [154, 124, '#FFC800'],
      ].map(([x, y, c], i) => (
        <motion.g key={i} animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.8 + (i % 3) * 0.5, repeat: Infinity, delay: i * 0.3 }}>
          <path d={`M${x} ${Number(y) - 7} L${Number(x) + 6} ${y} L${x} ${Number(y) + 7} L${Number(x) - 6} ${y} Z`} fill={String(c)} stroke="#fff" strokeWidth="1.2" />
        </motion.g>
      ))}
    </g>
  ),
  pirate: (
    <g>
      <rect width="200" height="200" fill="#8FDBFF" />
      <circle cx="160" cy="40" r="18" fill="#FFE066" />
      <rect y="120" width="200" height="80" fill="#1CB0F6" />
      <path d="M0 130 Q15 124 30 130 T60 130 T90 130 T120 130 T150 130 T180 130 T210 130" fill="none" stroke="#DDF4FF" strokeWidth="3" />
      <ellipse cx="30" cy="124" rx="34" ry="10" fill="#F5D58A" />
      <path d="M30 122 Q28 98 36 82" stroke="#7A4420" strokeWidth="4" fill="none" />
      <path d="M36 82 q-20 -4 -26 6 q14 -6 26 -6 q-4 -16 -18 -16 q10 6 18 16 q10 -14 24 -8 q-14 0 -24 8 q16 0 20 12 q-10 -8 -20 -12z" fill="#58CC02" />
    </g>
  ),
  wizard: (
    <g>
      <rect width="200" height="200" fill="#2B1B5A" />
      <circle cx="158" cy="42" r="18" fill="#FFF3C4" />
      <circle cx="166" cy="36" r="16" fill="#2B1B5A" />
      {[
        [30, 30],
        [60, 15],
        [120, 22],
        [185, 90],
        [20, 90],
      ].map(([x, y], i) => (
        <motion.g key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2 + (i % 3), repeat: Infinity, delay: i * 0.4 }}>
          {star(x, y, 5)}
        </motion.g>
      ))}
      <path d="M6 200V110h8v-10h6v10h6v-10h6v10h8v90z" fill="#1A1040" />
      <path d="M2 110l20-30 20 30z" fill="#3B2A7A" />
      <rect x="18" y="130" width="8" height="12" rx="4" fill="#FFC800" />
    </g>
  ),
  hero: (
    <g>
      <rect width="200" height="200" fill="#1B2A4A" />
      <circle cx="40" cy="36" r="12" fill="#FFF3C4" />
      {[
        [0, 110, 34],
        [36, 90, 30],
        [150, 100, 26],
        [174, 80, 30],
      ].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={200 - y} fill="#26365E" />
          {[0, 1, 2, 3].map((r) => (
            <rect key={r} x={x + 6} y={y + 8 + r * 16} width="6" height="7" fill="#FFC800" opacity={(r + i) % 2 ? 0.9 : 0.35} />
          ))}
        </g>
      ))}
    </g>
  ),
  chef: (
    <g>
      <rect width="200" height="200" fill="#FFF1DC" />
      <path d="M0 40h200M0 80h200M40 0v120M80 0v120M120 0v120M160 0v120" stroke="#FFE2BC" strokeWidth="3" />
      <rect y="150" width="200" height="50" fill="#C27A45" />
      <rect y="146" width="200" height="8" fill="#E8A06A" />
      <circle cx="30" cy="40" r="14" fill="#AFAFAF" />
      <rect x="28" y="10" width="4" height="18" fill="#777" />
      <circle cx="172" cy="46" r="12" fill="#FF9600" />
      <rect x="170" y="18" width="4" height="18" fill="#777" />
    </g>
  ),
  knight: (
    <g>
      <rect width="200" height="200" fill="#A7D8FF" />
      <ellipse cx="100" cy="210" rx="150" ry="60" fill="#58CC02" />
      <path d="M150 150V90h8v-8h6v8h6v-8h6v8h8v60z" fill="#AFAFAF" />
      <path d="M160 82V62l10 5-10 5" fill="#FF4B4B" stroke="#777" strokeWidth="2" />
      <path d="M168 150v-14a5 5 0 0 1 10 0v14z" fill="#7A4420" />
      <ellipse cx="40" cy="40" rx="22" ry="8" fill="#fff" />
      <ellipse cx="54" cy="34" rx="14" ry="8" fill="#fff" />
    </g>
  ),
  detective: (
    <g>
      <rect width="200" height="200" fill="#5C4033" />
      {[30, 75, 120].map((y) => (
        <g key={y}>
          <rect y={y + 34} width="200" height="6" fill="#3E2A20" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={i * 15 + 2} y={y + (i % 3) * 3} width="11" height={34 - (i % 3) * 3} rx="2" fill={['#FF4B4B', '#1CB0F6', '#FFC800', '#58CC02', '#CE82FF'][(i + y) % 5]} opacity="0.85" />
          ))}
        </g>
      ))}
    </g>
  ),
}

/** Capa de detrás del cuerpo (la capa del héroe) */
export const EXTRA_BACK: Record<string, ReactNode> = {
  hero: <path d="M62 140 Q100 150 138 140 L176 205 L24 205 Z" fill="#FF4B4B" stroke="#EA2B2B" strokeWidth="3" />,
}

/** Cuerpo */
export const EXTRA_SHIRT: Record<string, ReactNode> = {
  miner: (
    <g>
      <ellipse cx="100" cy="195" rx="62" ry="52" fill="#F28C28" />
      <path d="M62 160 Q100 150 138 160 L146 205 L54 205 Z" fill="#2F5D9E" />
      <path d="M72 150 L80 166 M128 150 L120 166" stroke="#2F5D9E" strokeWidth="9" strokeLinecap="round" />
      <path d="M56 180 H144 M54 194 H146" stroke="#FFE066" strokeWidth="5" />
      <rect x="88" y="166" width="24" height="10" rx="2" fill="#24497F" />
      <circle cx="80" cy="166" r="3" fill="#FFC800" />
      <circle cx="120" cy="166" r="3" fill="#FFC800" />
    </g>
  ),
  pirate: (
    <g>
      <ellipse cx="100" cy="195" rx="62" ry="52" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
      <path d="M50 165h100M44 180h112" stroke="#FF4B4B" strokeWidth="7" />
      <path d="M44 150 Q62 146 76 150 L82 205 L40 205 Z M156 150 Q138 146 124 150 L118 205 L160 205 Z" fill="#3C3C3C" />
      <rect x="60" y="188" width="80" height="10" fill="#7A4420" />
      <rect x="93" y="186" width="14" height="14" rx="2" fill="#FFC800" />
    </g>
  ),
  wizard: (
    <g>
      <ellipse cx="100" cy="195" rx="64" ry="54" fill="#7B3FE4" />
      <path d="M84 144 L100 196 L116 144" fill="none" stroke="#FFC800" strokeWidth="5" />
      {star(70, 175, 6)}
      {star(132, 180, 5)}
      {star(112, 162, 4)}
    </g>
  ),
  hero: (
    <g>
      <ellipse cx="100" cy="195" rx="62" ry="52" fill="#1CB0F6" />
      <circle cx="100" cy="172" r="15" fill="#FFC800" stroke="#E5A500" strokeWidth="3" />
      <text x="100" y="179" textAnchor="middle" fontSize="20" fontWeight="900" fill="#FF4B4B" fontFamily="Nunito, system-ui, sans-serif">
        K
      </text>
      <rect x="56" y="192" width="88" height="8" fill="#FFC800" />
    </g>
  ),
  chef: (
    <g>
      <ellipse cx="100" cy="195" rx="62" ry="52" fill="#fff" stroke="#E5E5E5" strokeWidth="3" />
      <path d="M100 146 V205" stroke="#E5E5E5" strokeWidth="2" />
      {[160, 174, 188].map((y) => (
        <g key={y}>
          <circle cx="90" cy={y} r="3" fill="#AFAFAF" />
          <circle cx="110" cy={y} r="3" fill="#AFAFAF" />
        </g>
      ))}
    </g>
  ),
  knight: (
    <g>
      <ellipse cx="100" cy="195" rx="64" ry="54" fill="#B8C2CC" stroke="#8A96A3" strokeWidth="3" />
      <path d="M48 168 Q100 180 152 168M42 186 Q100 198 158 186" fill="none" stroke="#8A96A3" strokeWidth="3" />
      <path d="M92 150h16v12h12v14h-12v20H92v-20H80v-14h12z" fill="#FF4B4B" />
    </g>
  ),
  detective: (
    <g>
      <ellipse cx="100" cy="195" rx="64" ry="54" fill="#B08A5A" />
      <path d="M78 144 L100 180 L122 144 L132 150 L104 196 L96 196 L68 150 Z" fill="#8B6A40" />
      <rect x="40" y="186" width="120" height="9" fill="#6B4E2A" />
      <circle cx="88" cy="176" r="3" fill="#4B3420" />
      <circle cx="112" cy="176" r="3" fill="#4B3420" />
    </g>
  ),
}

/** Color de las mangas: [relleno, borde] */
export const EXTRA_SLEEVE: Record<string, [string, string]> = {
  miner: ['#F28C28', '#C96A12'],
  pirate: ['#FFFFFF', '#E5E5E5'],
  wizard: ['#7B3FE4', '#5A2AA8'],
  hero: ['#1CB0F6', '#1899D6'],
  chef: ['#FFFFFF', '#E5E5E5'],
  knight: ['#B8C2CC', '#8A96A3'],
  detective: ['#B08A5A', '#8B6A40'],
}

/** Accesorio del pecho (encima del cuerpo, debajo de los brazos) */
export const EXTRA_CHEST: Record<string, ReactNode> = {
  chef: <path d="M80 140 L120 140 L100 166 Z" fill="#FF4B4B" stroke="#EA2B2B" strokeWidth="2" />,
  knight: (
    <g>
      <path d="M58 156h34v18c0 12-8 20-17 24-9-4-17-12-17-24z" fill="#1CB0F6" stroke="#1899D6" strokeWidth="3" />
      <path d="M75 160v34M62 172h26" stroke="#FFC800" strokeWidth="4" />
    </g>
  ),
}

/** Accesorio que flota o va al hombro (encima de todo) */
export const EXTRA_FLOAT: Record<string, ReactNode> = {
  miner: (
    <motion.g animate={{ rotate: [0, -6, 0] }} style={{ transformOrigin: '150px 176px' }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M150 178 L176 112" stroke="#8B5E34" strokeWidth="7" strokeLinecap="round" />
      <path d="M150 112 Q176 96 198 116 Q178 108 176 112 Q172 110 150 112 Z" fill="#B8C2CC" stroke="#5C6773" strokeWidth="3" strokeLinejoin="round" />
    </motion.g>
  ),
  pirate: (
    <motion.g animate={{ rotate: [-4, 4, -4] }} style={{ transformOrigin: '36px 130px' }} transition={{ duration: 2, repeat: Infinity }}>
      <ellipse cx="36" cy="124" rx="12" ry="16" fill="#58CC02" />
      <circle cx="38" cy="104" r="10" fill="#FF4B4B" />
      <path d="M46 104 q8 2 4 10 q-4 -4 -6 -4z" fill="#FFC800" />
      <circle cx="40" cy="102" r="2.5" fill="#2B2B2B" />
      <path d="M28 132 q-4 10 4 14 q2 -6 2 -12z" fill="#1CB0F6" />
    </motion.g>
  ),
  wizard: (
    <motion.g animate={{ y: [0, -6, 0], rotate: [0, 6, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M150 80 L178 36" stroke="#5C3315" strokeWidth="5" strokeLinecap="round" />
      {star(178, 34, 11, '#FFC800')}
      <circle cx="166" cy="24" r="2.5" fill="#FFF3C4" />
      <circle cx="190" cy="48" r="2" fill="#FFF3C4" />
    </motion.g>
  ),
  detective: (
    <motion.g animate={{ rotate: [0, -8, 0] }} style={{ transformOrigin: '160px 160px' }} transition={{ duration: 3, repeat: Infinity }}>
      <path d="M150 170 L134 192" stroke="#5C3315" strokeWidth="7" strokeLinecap="round" />
      <circle cx="162" cy="154" r="17" fill="#DDF4FF" fillOpacity="0.6" stroke="#4B4B4B" strokeWidth="5" />
      <path d="M154 146 q4 -4 10 -3" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    </motion.g>
  ),
  hero: null,
}

/** Sombreros y cascos (encima de la cabeza) */
export const EXTRA_HAT: Record<string, ReactNode> = {
  miner: (
    <g>
      <path d="M54 56 Q100 -2 146 56 Z" fill="#FFC800" stroke="#D9A400" strokeWidth="3" />
      <path d="M100 28 V50" stroke="#D9A400" strokeWidth="4" />
      <rect x="48" y="50" width="104" height="9" rx="4" fill="#E5B000" stroke="#D9A400" strokeWidth="2" />
      <rect x="88" y="26" width="24" height="16" rx="5" fill="#3C3C3C" />
      <motion.circle cx="100" cy="34" r="12" fill="#FFF6B0" animate={{ opacity: [0.35, 0.7, 0.35] }} transition={{ duration: 1.6, repeat: Infinity }} />
      <circle cx="100" cy="34" r="6" fill="#FFF9D6" stroke="#FFE066" strokeWidth="2" />
    </g>
  ),
  pirate: (
    <g>
      <path d="M42 54 Q60 40 72 44 Q86 14 100 14 Q114 14 128 44 Q140 40 158 54 Q100 40 42 54 Z" fill="#2B2B2B" />
      <path d="M44 53 Q100 40 156 53" fill="none" stroke="#FFC800" strokeWidth="3" />
      <circle cx="100" cy="32" r="7" fill="#fff" />
      <circle cx="97.5" cy="31" r="1.6" fill="#2B2B2B" />
      <circle cx="102.5" cy="31" r="1.6" fill="#2B2B2B" />
    </g>
  ),
  wizard: (
    <g>
      <path d="M62 52 L104 -8 Q112 -2 108 6 L138 52 Z" fill="#7B3FE4" />
      <ellipse cx="100" cy="52" rx="56" ry="9" fill="#5A2AA8" />
      <rect x="66" y="40" width="68" height="7" fill="#FFC800" />
      {star(92, 24, 6)}
      {star(114, 32, 4)}
    </g>
  ),
  hero: (
    <path
      d="M58 70 Q100 58 142 70 L140 92 Q100 98 60 92 Z M72 78 a10 11 0 1 0 20 0 a10 11 0 1 0 -20 0 Z M108 78 a10 11 0 1 0 20 0 a10 11 0 1 0 -20 0 Z"
      fill="#FF4B4B"
      fillRule="evenodd"
      stroke="#EA2B2B"
      strokeWidth="2"
    />
  ),
  chef: (
    <g>
      <circle cx="78" cy="28" r="16" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
      <circle cx="122" cy="28" r="16" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
      <circle cx="100" cy="18" r="19" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
      <rect x="66" y="34" width="68" height="18" rx="4" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
    </g>
  ),
  knight: (
    <g>
      <path d="M54 56 Q100 -2 146 56 Z" fill="#B8C2CC" stroke="#8A96A3" strokeWidth="3" />
      <rect x="52" y="50" width="96" height="9" rx="3" fill="#8A96A3" />
      <path d="M100 14 Q116 -2 132 10 Q118 6 104 20 Z" fill="#FF4B4B" />
      <path d="M100 18 v34" stroke="#8A96A3" strokeWidth="3" />
    </g>
  ),
  detective: (
    <g>
      <path d="M58 54 Q100 6 142 54 Z" fill="#8B5E34" />
      <path d="M70 40 L130 40 M64 48 L136 48 M86 20 L80 54 M114 20 L120 54" stroke="#6B4423" strokeWidth="2" />
      <path d="M62 54 Q100 46 138 54 Q100 62 62 54 Z" fill="#6B4423" />
      <path d="M58 52 Q48 60 56 70 Q62 62 66 54 Z M142 52 Q152 60 144 70 Q138 62 134 54 Z" fill="#8B5E34" />
    </g>
  ),
}

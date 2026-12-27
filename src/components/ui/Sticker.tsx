import { motion, type TargetAndTransition, type Transition } from 'framer-motion'
import type { ReactNode } from 'react'

// ── Iconos propios de Kiko ──
// Dibujos SVG planos con sombra inferior y brillo, en la paleta de la app.
// <Sticker e="💎" /> dibuja el icono de ese emoji; si no hay dibujo, usa el emoji.

const O = '#3C3C3C' // contorno suave de ojos y detalles

/** Cara redonda reutilizable para personas. */
function face(skin: string, hair: ReactNode, extra?: ReactNode): ReactNode {
  return (
    <>
      <circle cx="32" cy="36" r="20" fill={skin} />
      <path d="M12 38a20 20 0 0 0 40 0 20 18 0 0 1-40 0z" fill="#000" opacity=".08" />
      {hair}
      <circle cx="25" cy="38" r="2.6" fill={O} />
      <circle cx="39" cy="38" r="2.6" fill={O} />
      <path d="M26 46q6 5 12 0" fill="none" stroke={O} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="21" cy="44" r="2.6" fill="#FF8FA3" opacity=".6" />
      <circle cx="43" cy="44" r="2.6" fill="#FF8FA3" opacity=".6" />
      {extra}
    </>
  )
}

const SKIN = '#FFD3A8'
const SKIN2 = '#E0A574'

const person = {
  woman: face(
    SKIN,
    <>
      <path d="M10 40c0-18 8-28 22-28s22 10 22 28c-3-9-6-14-8-16-8 4-20 4-30 3-3 3-5 8-6 13z" fill="#8B4A2B" />
      <path d="M10 36c-2 10 0 18 4 22l4-2c-3-6-4-12-2-20zM54 36c2 10 0 18-4 22l-4-2c3-6 4-12 2-20z" fill="#8B4A2B" />
    </>,
  ),
  man: face(SKIN2, <path d="M13 32c0-14 8-20 19-20s19 6 19 20c-6-6-14-8-19-8s-13 2-19 8z" fill="#3C2A1E" />),
  girl: face(
    SKIN,
    <>
      <path d="M12 36c0-14 8-22 20-22s20 8 20 22c-6-7-14-10-20-10s-14 3-20 10z" fill="#F4A21C" />
      <circle cx="11" cy="30" r="6" fill="#F4A21C" />
      <circle cx="53" cy="30" r="6" fill="#F4A21C" />
    </>,
  ),
  boy: face(SKIN, <path d="M13 33c0-13 8-20 19-20 9 0 15 4 18 10l-6-2 2 5c-5-3-9-4-14-4-7 0-13 4-19 11z" fill="#6B3E26" />),
  adult: face(SKIN2, <path d="M12 34c0-14 8-21 20-21s20 7 20 21c-5-5-12-8-20-8s-15 3-20 8z" fill="#5B5B5B" />),
  chef: face(
    SKIN,
    <>
      <rect x="18" y="14" width="28" height="8" rx="2" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
      <path d="M17 16c-6-1-7-10 0-11 2-5 9-5 11-1 2-4 9-4 11 0 3-4 10-3 10 3 4 3 1 10-4 9z" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
    </>,
  ),
  doctor: face(
    SKIN2,
    <path d="M13 33c0-13 8-20 19-20s19 7 19 20c-5-5-12-7-19-7s-14 2-19 7z" fill="#2B2B2B" />,
    <path d="M20 58c2-6 6-6 6-10M44 58c-2-6-6-6-6-10" fill="none" stroke="#1CB0F6" strokeWidth="3" strokeLinecap="round" />,
  ),
  farmer: face(
    SKIN,
    <>
      <ellipse cx="32" cy="22" rx="26" ry="5" fill="#E5A500" />
      <path d="M18 22c0-10 6-14 14-14s14 4 14 14z" fill="#FFC800" />
      <rect x="18" y="18" width="28" height="3" fill="#FF4B4B" />
    </>,
  ),
}

/** Cada dibujo ocupa una caja de 64×64. */
const ICONS: Record<string, ReactNode> = {
  '💎': (
    <>
      <path d="M18 10h28l12 14-26 32L6 24z" fill="#1CB0F6" />
      <path d="M6 24h52L32 56z" fill="#1899D6" />
      <path d="M18 10l6 14h16l6-14M6 24l26 32 26-32M24 24l8 32 8-32" fill="none" stroke="#84D8FF" strokeWidth="2" />
      <path d="M20 13l4 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '🔥': (
    <>
      <path d="M32 4c4 10 18 16 18 34a18 18 0 0 1-36 0c0-8 4-14 8-17 0 6 3 9 6 10-2-10 0-20 4-27z" fill="#FF9600" />
      <path d="M32 26c3 7 10 10 10 18a10 10 0 0 1-20 0c0-5 3-8 5-9 0 3 2 5 4 5-1-5 0-10 1-14z" fill="#FFC800" />
      <path d="M32 44c2 3 5 4 5 7a5 5 0 0 1-10 0c0-3 3-4 5-7z" fill="#FFF3C4" />
    </>
  ),
  '❤': (
    <>
      <path d="M32 56S6 40 6 22c0-8 6-14 14-14 6 0 10 4 12 8 2-4 6-8 12-8 8 0 14 6 14 14 0 18-26 34-26 34z" fill="#FF4B4B" />
      <path d="M32 56S6 40 6 22c0 14 26 28 26 28s26-14 26-28c0 18-26 34-26 34z" fill="#EA2B2B" />
      <ellipse cx="18" cy="19" rx="5" ry="3.5" fill="#fff" opacity=".7" transform="rotate(-35 18 19)" />
    </>
  ),
  '💔': (
    <>
      <path d="M30 54S6 40 6 22c0-8 6-14 14-14 6 0 10 4 12 8l-5 10 7 6-4 22z" fill="#FF4B4B" />
      <path d="M34 54s24-14 24-32c0-8-6-14-14-14-6 0-10 4-12 8l-3 10 7 6z" fill="#EA2B2B" />
    </>
  ),
  '⚡': (
    <>
      <path d="M38 4L12 36h16l-4 24 28-34H36z" fill="#FFC800" />
      <path d="M52 26L24 60l4-24h8z" fill="#E5A500" />
      <path d="M34 10L20 30" stroke="#FFF3C4" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '🎯': (
    <>
      <circle cx="30" cy="34" r="24" fill="#FF4B4B" />
      <circle cx="30" cy="34" r="17" fill="#fff" />
      <circle cx="30" cy="34" r="10" fill="#FF4B4B" />
      <circle cx="30" cy="34" r="4" fill="#fff" />
      <path d="M30 34L54 10" stroke="#4B4B4B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M50 6l2 6 6 2-6 4-6-6z" fill="#58CC02" />
    </>
  ),
  '🎁': (
    <>
      <rect x="8" y="26" width="48" height="32" rx="4" fill="#CE82FF" />
      <rect x="8" y="48" width="48" height="10" rx="3" fill="#A568CC" />
      <rect x="5" y="18" width="54" height="12" rx="4" fill="#D898FF" />
      <rect x="28" y="18" width="8" height="40" fill="#FFC800" />
      <path d="M32 18c-6-10-18-10-16-2 1 3 8 3 16 2zM32 18c6-10 18-10 16-2-1 3-8 3-16 2z" fill="#FFC800" stroke="#E5A500" strokeWidth="2" />
    </>
  ),
  '👑': (
    <>
      <path d="M8 22l12 10 12-18 12 18 12-10-6 30H14z" fill="#FFC800" />
      <path d="M14 46h36l-2 6H16z" fill="#E5A500" />
      <circle cx="8" cy="20" r="4" fill="#FFC800" />
      <circle cx="32" cy="12" r="4" fill="#FFC800" />
      <circle cx="56" cy="20" r="4" fill="#FFC800" />
      <circle cx="32" cy="38" r="4" fill="#FF4B4B" />
      <circle cx="20" cy="40" r="3" fill="#1CB0F6" />
      <circle cx="44" cy="40" r="3" fill="#58CC02" />
    </>
  ),
  '🛡': (
    <>
      <path d="M32 4l24 8v16c0 16-10 26-24 32C18 54 8 44 8 28V12z" fill="#1CB0F6" />
      <path d="M32 4v56C18 54 8 44 8 28V12z" fill="#1899D6" />
      <path d="M32 14l14 5v10c0 10-6 16-14 20-8-4-14-10-14-20V19z" fill="#84D8FF" />
      <path d="M25 32l5 5 10-10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  '🧊': (
    <>
      <path d="M32 6l24 12v28L32 58 8 46V18z" fill="#84D8FF" />
      <path d="M32 30v28L8 46V18z" fill="#5AC8F5" />
      <path d="M8 18l24 12 24-12" fill="none" stroke="#DDF4FF" strokeWidth="2.5" />
      <path d="M16 24l6 3" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '📖': (
    <>
      <path d="M32 14C24 8 14 8 4 10v40c10-2 20-2 28 4z" fill="#1CB0F6" />
      <path d="M32 14c8-6 18-6 28-4v40c-10-2-20-2-28 4z" fill="#1899D6" />
      <path d="M32 16c-6-4-14-4-22-3v34c8-1 16-1 22 3zM32 16c6-4 14-4 22-3v34c-8-1-16-1-22 3z" fill="#fff" />
      <path d="M15 22h11M15 28h11M15 34h8M38 22h11M38 28h11M38 34h8" stroke="#CFCFCF" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  '📚': (
    <>
      <rect x="8" y="44" width="48" height="12" rx="2" fill="#FF4B4B" />
      <rect x="12" y="30" width="42" height="12" rx="2" fill="#1CB0F6" transform="rotate(-4 33 36)" />
      <rect x="10" y="16" width="44" height="12" rx="2" fill="#58CC02" transform="rotate(3 32 22)" />
      <path d="M8 50h48M12 36h42M10 22h44" stroke="#fff" strokeWidth="2" opacity=".5" />
    </>
  ),
  '🏆': (
    <>
      <path d="M18 8h28v14a14 14 0 0 1-28 0z" fill="#FFC800" />
      <path d="M18 14H8c0 10 6 14 12 14M46 14h10c0 10-6 14-12 14" fill="none" stroke="#FFC800" strokeWidth="4" />
      <path d="M32 36v10" stroke="#E5A500" strokeWidth="6" />
      <rect x="18" y="46" width="28" height="10" rx="3" fill="#E5A500" />
      <path d="M24 12v10" stroke="#FFF3C4" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '🥇': medal('#FFC800', '#E5A500', '1'),
  '🥈': medal('#D0D7DE', '#A9B3BD', '2'),
  '🥉': medal('#E8A06A', '#C27A45', '3'),
  '🏅': medal('#FFC800', '#E5A500', '★'),
  '✅': (
    <>
      <rect x="6" y="6" width="52" height="52" rx="14" fill="#58CC02" />
      <rect x="6" y="40" width="52" height="18" rx="10" fill="#58A700" />
      <path d="M18 33l9 9 19-19" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  '✨': (
    <>
      <path d="M26 6c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z" fill="#FFC800" />
      <path d="M48 34c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill="#FFC800" />
      <path d="M14 44c1 4 2 5 6 6-4 1-5 2-6 6-1-4-2-5-6-6 4-1 5-2 6-6z" fill="#CE82FF" />
    </>
  ),
  '⭐': star('#FFC800', '#E5A500'),
  '🌟': star('#FFC800', '#E5A500'),
  '🌱': (
    <>
      <path d="M32 58V30" stroke="#58A700" strokeWidth="5" strokeLinecap="round" />
      <path d="M32 34C30 18 18 12 6 14c0 14 12 22 26 20z" fill="#58CC02" />
      <path d="M32 30c2-12 12-18 24-16 0 12-10 18-24 16z" fill="#89E219" />
      <ellipse cx="32" cy="58" rx="18" ry="4" fill="#C27A45" />
    </>
  ),
  '🚀': (
    <>
      <path d="M44 6c8 0 14 6 14 14L34 44 20 30z" fill="#E5E5E5" />
      <path d="M58 20L34 44l-6-6 24-24c3 0 6 3 6 6z" fill="#CFCFCF" />
      <circle cx="42" cy="22" r="6" fill="#1CB0F6" stroke="#fff" strokeWidth="3" />
      <path d="M20 30l-10 2-4 8 12-2zM34 44l-2 10-8 4 2-12z" fill="#FF4B4B" />
      <path d="M22 42c-6 0-12 6-14 16 10-2 16-8 16-14z" fill="#FF9600" />
      <path d="M20 46c-3 1-6 4-7 9 5-1 8-4 9-7z" fill="#FFC800" />
    </>
  ),
  '💻': (
    <>
      <rect x="10" y="10" width="44" height="32" rx="4" fill="#4B4B4B" />
      <rect x="14" y="14" width="36" height="24" rx="2" fill="#1CB0F6" />
      <path d="M22 22l-4 4 4 4M42 22l4 4-4 4M34 20l-4 12" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 46h56l-4 8H8z" fill="#AFAFAF" />
      <rect x="26" y="46" width="12" height="3" rx="1" fill="#777" />
    </>
  ),
  '♟': piece(<path d="M32 10a8 8 0 0 1 5 14c4 3 5 8 4 12h-18c-1-4 0-9 4-12a8 8 0 0 1 5-14z" />),
  '♞': piece(<path d="M22 40c0-10 2-16 8-22l-2-8c6 1 10 4 12 8 6 2 10 8 8 16l-8-2c-2 3-4 4-8 4 2 2 4 3 6 4z" />),
  '♚': piece(<path d="M30 6h4v5h5v4h-5v4c6 2 10 8 8 17H22c-2-9 2-15 8-17v-4h-5v-4h5z" />),
  '♛': piece(<path d="M20 16l4 6 4-10 4 8 4-8 4 10 4-6 2 20H18zM24 12a3 3 0 1 0 0 .1zM32 8a3 3 0 1 0 0 .1zM40 12a3 3 0 1 0 0 .1z" />),
  '♜': piece(<path d="M20 10h6v5h4v-5h4v5h4v-5h6v10l-4 3 2 13H22l2-13-4-3z" />),
  '🏁': (
    <>
      <path d="M12 6v54" stroke="#777" strokeWidth="4" strokeLinecap="round" />
      <path d="M14 8h40v28H14z" fill="#fff" stroke="#4B4B4B" strokeWidth="2" />
      <path d="M14 8h10v7H14zM34 8h10v7H34zM24 15h10v7H24zM44 15h10v7H44zM14 22h10v7H14zM34 22h10v7H34zM24 29h10v7H24zM44 29h10v7H44z" fill="#4B4B4B" />
    </>
  ),
  '🤝': (
    <>
      <path d="M4 26l12-10 10 4 6-2 8 2 10-4 10 10-8 10-14 12c-3 2-6 1-7-1-3 2-6 1-7-2-3 1-6-1-6-4-3 0-5-3-4-6z" fill="#FFC800" />
      <path d="M26 20l-8 10c-2 3 2 6 5 4l9-8 12 12" fill="none" stroke="#E5A500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 24l10-8 4 4L6 30zM62 24l-10-8-4 4 10 10z" fill="#1CB0F6" />
    </>
  ),
  '👋': hand('#FFC800', <path d="M50 10c4 2 6 6 6 10M54 4c5 3 8 8 8 14" fill="none" stroke="#1CB0F6" strokeWidth="3" strokeLinecap="round" />),
  '🖐': hand('#FFC800'),
  '✋': hand('#FFC800'),
  '🙋': hand('#FFC800'),
  '💬': (
    <>
      <path d="M10 8h44a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H28L14 58V46h-4a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="#1CB0F6" />
      <circle cx="20" cy="27" r="4" fill="#fff" />
      <circle cx="32" cy="27" r="4" fill="#fff" />
      <circle cx="44" cy="27" r="4" fill="#fff" />
    </>
  ),
  '🗣': (
    <>
      <path d="M6 48c0-14 6-26 20-26s18 10 18 18l4 6-4 2v6c0 3-3 4-8 4v4H14v-6c-5-2-8-6-8-8z" fill="#4B4B4B" opacity=".85" />
      <path d="M50 20c4 4 6 8 6 12M54 12c6 6 8 13 8 20" fill="none" stroke="#1CB0F6" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  '📊': (
    <>
      <rect x="6" y="6" width="52" height="52" rx="10" fill="#fff" stroke="#E5E5E5" strokeWidth="3" />
      <rect x="14" y="34" width="9" height="16" rx="2" fill="#FFC800" />
      <rect x="27" y="22" width="9" height="28" rx="2" fill="#58CC02" />
      <rect x="40" y="14" width="9" height="36" rx="2" fill="#1CB0F6" />
    </>
  ),
  '📈': (
    <>
      <rect x="6" y="6" width="52" height="52" rx="10" fill="#fff" stroke="#E5E5E5" strokeWidth="3" />
      <path d="M12 46l12-12 8 8 18-20" fill="none" stroke="#58CC02" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 20h9v9" fill="none" stroke="#58CC02" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  '🧩': (
    <path
      d="M8 18h12a6 6 0 1 1 12 0h12v12a6 6 0 1 1 0 12v12H32a6 6 0 1 0-12 0H8V42a6 6 0 1 0 0-12z"
      fill="#58CC02"
      stroke="#58A700"
      strokeWidth="3"
    />
  ),
  '🧱': (
    <>
      <rect x="4" y="12" width="56" height="40" rx="3" fill="#E8713C" />
      <path d="M4 25h56M4 38h56M22 12v13M42 12v13M12 25v13M32 25v13M52 25v13M22 38v14M42 38v14" stroke="#FFD9C2" strokeWidth="2.5" />
    </>
  ),
  '🧭': (
    <>
      <circle cx="32" cy="32" r="26" fill="#1CB0F6" />
      <circle cx="32" cy="32" r="20" fill="#fff" />
      <path d="M32 14l6 18h-12z" fill="#FF4B4B" />
      <path d="M32 50l-6-18h12z" fill="#AFAFAF" />
      <circle cx="32" cy="32" r="3" fill="#4B4B4B" />
    </>
  ),
  '🎨': (
    <>
      <path d="M32 6C16 6 4 17 4 31c0 12 10 18 18 14 4-2 8 0 8 5 0 6 4 8 8 8 14-1 22-13 22-27C60 17 48 6 32 6z" fill="#FFC800" />
      <circle cx="20" cy="24" r="5" fill="#FF4B4B" />
      <circle cx="32" cy="16" r="5" fill="#1CB0F6" />
      <circle cx="45" cy="22" r="5" fill="#58CC02" />
      <circle cx="47" cy="36" r="5" fill="#CE82FF" />
    </>
  ),
  '📦': (
    <>
      <path d="M32 6l26 12v28L32 58 6 46V18z" fill="#E8A06A" />
      <path d="M32 30v28L6 46V18z" fill="#C27A45" />
      <path d="M6 18l26 12 26-12M19 12l26 12v8" fill="none" stroke="#FFD9C2" strokeWidth="3" />
    </>
  ),
  '🛒': (
    <>
      <path d="M4 10h8l6 30h32l6-22H16" fill="none" stroke="#4B4B4B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 18h39l-6 22H21z" fill="#1CB0F6" />
      <circle cx="24" cy="52" r="5" fill="#4B4B4B" />
      <circle cx="46" cy="52" r="5" fill="#4B4B4B" />
    </>
  ),
  '🍎': (
    <>
      <path d="M32 18c-6-4-22-4-24 12-2 16 10 30 18 28 3-1 4-2 6-2s3 1 6 2c8 2 20-12 18-28-2-16-18-16-24-12z" fill="#FF4B4B" />
      <path d="M32 56c-2 0-3 1-6 2-8 2-20-12-18-28 2 14 12 22 24 22s22-8 24-22c2 16-10 30-18 28-3-1-4-2-6-2z" fill="#EA2B2B" />
      <path d="M32 18c0-6 2-10 6-12" stroke="#7A4420" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M34 14c4-6 12-6 14-2-4 4-10 4-14 2z" fill="#58CC02" />
      <ellipse cx="18" cy="28" rx="3" ry="5" fill="#fff" opacity=".6" transform="rotate(20 18 28)" />
    </>
  ),
  '🍞': (
    <>
      <path d="M8 26c0-10 10-16 24-16s24 6 24 16c0 4-3 6-6 6v20H14V32c-3 0-6-2-6-6z" fill="#E8A06A" />
      <path d="M14 32h36v20H14z" fill="#FFE0B8" />
      <path d="M18 18c4-2 8-3 14-3" stroke="#FFD9C2" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '🥨': (
    <path
      d="M32 30c-8-14-26-12-26 4 0 10 8 16 18 14l8-6 8 6c10 2 18-4 18-14 0-16-18-18-26-4zM20 46l24-20M44 46L20 26"
      fill="none"
      stroke="#C27A45"
      strokeWidth="8"
      strokeLinecap="round"
    />
  ),
  '☕': (
    <>
      <path d="M10 22h36v18a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14z" fill="#fff" stroke="#E5E5E5" strokeWidth="3" />
      <path d="M46 26h4a7 7 0 0 1 0 14h-5" fill="none" stroke="#E5E5E5" strokeWidth="4" />
      <ellipse cx="28" cy="24" rx="16" ry="3" fill="#7A4420" />
      <path d="M22 8c-2 4 2 6 0 10M32 6c-2 4 2 6 0 10" stroke="#CFCFCF" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '🌳': (
    <>
      <rect x="28" y="38" width="8" height="20" rx="2" fill="#7A4420" />
      <circle cx="32" cy="24" r="16" fill="#58CC02" />
      <circle cx="18" cy="32" r="10" fill="#58CC02" />
      <circle cx="46" cy="32" r="10" fill="#58A700" />
      <circle cx="26" cy="18" r="5" fill="#89E219" />
    </>
  ),
  '🌧': (
    <>
      <path d="M16 38a10 10 0 0 1 0-20 14 14 0 0 1 27-4 11 11 0 0 1 5 24z" fill="#CFD8E0" />
      <path d="M18 46l-3 8M30 46l-3 8M42 46l-3 8" stroke="#1CB0F6" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  '☀': (
    <>
      <path d="M32 2v10M32 52v10M2 32h10M52 32h10M10 10l7 7M47 47l7 7M54 10l-7 7M17 47l-7 7" stroke="#FFC800" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="32" cy="32" r="14" fill="#FFC800" />
      <circle cx="27" cy="27" r="4" fill="#FFF3C4" />
    </>
  ),
  '🏠': house('#FF4B4B'),
  '🏙': (
    <>
      <rect x="6" y="24" width="16" height="34" fill="#1CB0F6" />
      <rect x="24" y="8" width="16" height="50" fill="#1899D6" />
      <rect x="42" y="18" width="16" height="40" fill="#84D8FF" />
      <path d="M10 30h3M15 30h3M10 38h3M15 38h3M28 14h3M33 14h3M28 22h3M33 22h3M28 30h3M33 30h3M46 24h3M51 24h3M46 32h3M51 32h3" stroke="#fff" strokeWidth="3" />
    </>
  ),
  '🏥': (
    <>
      <rect x="8" y="14" width="48" height="44" rx="4" fill="#fff" stroke="#E5E5E5" strokeWidth="3" />
      <path d="M26 24h12v8h8v12h-8v8H26v-8h-8V32h8z" fill="#FF4B4B" />
    </>
  ),
  '🩺': (
    <>
      <path d="M18 6v16a10 10 0 0 0 20 0V6" fill="none" stroke="#4B4B4B" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 32v8a12 12 0 0 0 24 0v-6" fill="none" stroke="#4B4B4B" strokeWidth="4" />
      <circle cx="52" cy="30" r="6" fill="#1CB0F6" />
    </>
  ),
  '⏰': (
    <>
      <circle cx="32" cy="34" r="22" fill="#FF4B4B" />
      <circle cx="32" cy="34" r="16" fill="#fff" />
      <path d="M32 24v10l7 5" fill="none" stroke="#4B4B4B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="14" cy="12" r="7" fill="#FF4B4B" />
      <circle cx="50" cy="12" r="7" fill="#FF4B4B" />
    </>
  ),
  '⏳': (
    <>
      <path d="M14 6h36M14 58h36" stroke="#7A4420" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 8h28c0 14-10 18-10 24s10 10 10 24H18c0-14 10-18 10-24S18 22 18 8z" fill="#DDF4FF" stroke="#84D8FF" strokeWidth="2" />
      <path d="M24 16h16c-2 6-8 8-8 12-1-4-6-6-8-12zM22 54c2-6 6-8 10-8s8 2 10 8z" fill="#FFC800" />
    </>
  ),
  '📅': calendar(),
  '🗓': calendar(),
  '🧠': (
    <>
      <path d="M30 10c-6-4-14 0-14 6-8 0-12 8-8 14-4 6 0 14 8 14 0 6 8 10 14 6z" fill="#FF8FA3" />
      <path d="M34 10c6-4 14 0 14 6 8 0 12 8 8 14 4 6 0 14-8 14 0 6-8 10-14 6z" fill="#FFB3C1" />
      <path d="M18 24c4 0 6 2 6 6M46 24c-4 0-6 2-6 6M20 38c3-2 6-2 8 0M44 38c-3-2-6-2-8 0" fill="none" stroke="#E5647D" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  '🏰': (
    <>
      <path d="M6 22h10v-6h4v6h4v-6h4v6h8v-6h4v6h4v-6h4v6h10v36H6z" fill="#AFAFAF" />
      <path d="M6 22h52v6H6z" fill="#CFCFCF" />
      <path d="M26 58V44a6 6 0 0 1 12 0v14z" fill="#7A4420" />
      <path d="M32 4v12M32 4l10 4-10 4" fill="#FF4B4B" stroke="#777" strokeWidth="2" />
    </>
  ),
  '⚔': (
    <>
      <path d="M8 8l32 32M56 8L24 40" stroke="#CFCFCF" strokeWidth="6" strokeLinecap="round" />
      <path d="M36 44l8-8M28 44l-8-8" stroke="#FFC800" strokeWidth="5" strokeLinecap="round" />
      <path d="M42 46l10 10M22 46L12 56" stroke="#7A4420" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  '🔢': tile('#1CB0F6', '123'),
  '🔤': tile('#CE82FF', 'abc'),
  '💯': tile('#FF4B4B', '100'),
  '🔀': (
    <>
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#CE82FF" />
      <path d="M14 22h8l20 20h8M14 42h8l20-20h8M44 16l6 6-6 6M44 36l6 6-6 6" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  '🔁': loop('#58CC02'),
  '🔄': loop('#1CB0F6'),
  '🦊': (
    <>
      <path d="M8 6l16 14H12zM56 6L40 20h12z" fill="#F07A1E" />
      <path d="M10 10l9 9h-7zM54 10l-9 9h7z" fill="#FFD9C2" />
      <path d="M32 58C16 58 6 44 6 30c0-8 8-12 26-12s26 4 26 12c0 14-10 28-26 28z" fill="#F07A1E" />
      <path d="M32 58c-10 0-18-8-20-16 6 2 12 0 20-6 8 6 14 8 20 6-2 8-10 16-20 16z" fill="#fff" />
      <circle cx="22" cy="32" r="3.5" fill={O} />
      <circle cx="42" cy="32" r="3.5" fill={O} />
      <ellipse cx="32" cy="44" rx="4" ry="3" fill={O} />
    </>
  ),
  '📹': (
    <>
      <rect x="4" y="16" width="40" height="32" rx="8" fill="#1CB0F6" />
      <path d="M44 28l16-10v28L44 36z" fill="#1899D6" />
      <circle cx="16" cy="28" r="4" fill="#FF4B4B" />
    </>
  ),
  '👕': (
    <>
      <path d="M22 6l-16 8 6 14 6-3v31h28V25l6 3 6-14-16-8c-2 5-6 8-10 8s-8-3-10-8z" fill="#1CB0F6" />
      <path d="M18 40h28v16H18z" fill="#1899D6" />
    </>
  ),
  '🎓': (
    <>
      <path d="M2 24L32 10l30 14-30 14z" fill="#4B4B4B" />
      <path d="M14 30v12c0 6 36 6 36 0V30L32 38z" fill="#3C3C3C" />
      <path d="M54 28v16" stroke="#FFC800" strokeWidth="3" />
      <circle cx="54" cy="46" r="3" fill="#FFC800" />
    </>
  ),
  '🏔': (
    <>
      <path d="M2 58L22 20l10 14 8-10 22 34z" fill="#8E9AAF" />
      <path d="M22 20l-6 12 6-2 4 4 3-6zM40 24l-5 6 5 1 4 3 2-4z" fill="#fff" />
    </>
  ),
  '🗂': (
    <>
      <path d="M4 14h20l6 6h30v34H4z" fill="#FFC800" />
      <path d="M4 26h56v28H4z" fill="#E5A500" />
    </>
  ),
  '🙏': hand('#FFC800'),
  '😊': (
    <>
      <circle cx="32" cy="32" r="26" fill="#FFC800" />
      <path d="M18 26q4-5 8 0M38 26q4-5 8 0" fill="none" stroke={O} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M18 36q14 14 28 0" fill="none" stroke={O} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="16" cy="36" r="4" fill="#FF8FA3" opacity=".6" />
      <circle cx="48" cy="36" r="4" fill="#FF8FA3" opacity=".6" />
    </>
  ),
  '🤔': (
    <>
      <circle cx="32" cy="30" r="24" fill="#FFC800" />
      <circle cx="24" cy="26" r="3" fill={O} />
      <circle cx="40" cy="24" r="3" fill={O} />
      <path d="M26 40h12" stroke={O} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M18 48c4-4 10-4 12 0l-2 10c-6 0-10-4-10-10z" fill="#E5A500" />
    </>
  ),
  '💼': (
    <>
      <rect x="6" y="18" width="52" height="38" rx="6" fill="#7A4420" />
      <path d="M24 18v-6h16v6" fill="none" stroke="#5C3315" strokeWidth="4" />
      <rect x="6" y="32" width="52" height="6" fill="#5C3315" />
      <rect x="28" y="30" width="8" height="10" rx="2" fill="#FFC800" />
    </>
  ),
  '🔒': (
    <>
      <path d="M20 28v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#AFAFAF" strokeWidth="6" />
      <rect x="12" y="28" width="40" height="30" rx="6" fill="#FFC800" />
      <circle cx="32" cy="41" r="4" fill="#7A4420" />
      <path d="M32 44v6" stroke="#7A4420" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  '🪙': (
    <>
      <circle cx="32" cy="32" r="26" fill="#E5A500" />
      <circle cx="32" cy="30" r="24" fill="#FFC800" />
      <circle cx="32" cy="30" r="16" fill="none" stroke="#E5A500" strokeWidth="3" />
      <path d="M32 20v20M26 24h9a4 4 0 0 1 0 8h-6a4 4 0 0 0 0 8h9" fill="none" stroke="#E5A500" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  '🎉': (
    <>
      <path d="M6 58l12-36 24 24z" fill="#FFC800" />
      <path d="M10 46l4 4M14 34l14 14" stroke="#FF4B4B" strokeWidth="4" />
      <circle cx="44" cy="12" r="3" fill="#1CB0F6" />
      <circle cx="54" cy="26" r="3" fill="#58CC02" />
      <path d="M30 18c2-6 0-10 4-12M44 34c6-2 10 0 12-4" fill="none" stroke="#CE82FF" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  '💧': (
    <>
      <path d="M32 4C24 18 12 28 12 40a20 20 0 0 0 40 0C52 28 40 18 32 4z" fill="#1CB0F6" />
      <path d="M22 40a10 10 0 0 0 6 10" fill="none" stroke="#DDF4FF" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  '👩': person.woman,
  '👨': person.man,
  '👧': person.girl,
  '👦': person.boy,
  '🧑': person.adult,
  '👨‍🍳': person.chef,
  '👩‍🍳': person.chef,
  '🧑‍⚕': person.doctor,
  '🧑‍🌾': person.farmer,
}

function medal(fill: string, dark: string, text: string): ReactNode {
  return (
    <>
      <path d="M18 4h10l6 18h-10zM46 4H36l-6 18h10z" fill="#1CB0F6" />
      <circle cx="32" cy="40" r="20" fill={dark} />
      <circle cx="32" cy="38" r="18" fill={fill} />
      <text x="32" y="45" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff" fontFamily="Nunito, system-ui, sans-serif">
        {text}
      </text>
    </>
  )
}

function star(fill: string, dark: string): ReactNode {
  return (
    <>
      <path d="M32 4l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 24l20-2z" fill={fill} />
      <path d="M32 44l-18 11 5-20L4 24l20-2 8-18v40z" fill={dark} opacity=".35" />
    </>
  )
}

function piece(shape: ReactNode): ReactNode {
  return (
    <>
      <g fill="#4B4B4B">{shape}</g>
      <rect x="16" y="38" width="32" height="8" rx="3" fill="#4B4B4B" />
      <rect x="12" y="48" width="40" height="10" rx="4" fill="#3C3C3C" />
      <path d="M28 14c-2 2-3 4-3 6" stroke="#AFAFAF" strokeWidth="2.5" strokeLinecap="round" />
    </>
  )
}

function hand(fill: string, extra?: ReactNode): ReactNode {
  return (
    <>
      <path
        d="M20 32V14a4 4 0 0 1 8 0v14V10a4 4 0 0 1 8 0v18V12a4 4 0 0 1 8 0v20V20a4 4 0 0 1 8 0v18c0 12-8 22-20 22-8 0-12-4-16-10l-8-12a4 4 0 0 1 6-5z"
        fill={fill}
        stroke="#E5A500"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {extra}
    </>
  )
}

function house(roof: string): ReactNode {
  return (
    <>
      <path d="M32 6L4 30h8v28h40V30h8z" fill="#fff" stroke="#E5E5E5" strokeWidth="2" />
      <path d="M32 6L2 32l4 4 26-22 26 22 4-4z" fill={roof} />
      <rect x="26" y="40" width="12" height="18" rx="2" fill="#7A4420" />
      <rect x="16" y="36" width="8" height="8" rx="1" fill="#84D8FF" />
      <rect x="40" y="36" width="8" height="8" rx="1" fill="#84D8FF" />
    </>
  )
}

function calendar(): ReactNode {
  return (
    <>
      <rect x="6" y="10" width="52" height="48" rx="8" fill="#fff" stroke="#E5E5E5" strokeWidth="3" />
      <path d="M6 18a8 8 0 0 1 8-8h36a8 8 0 0 1 8 8v8H6z" fill="#FF4B4B" />
      <path d="M20 6v10M44 6v10" stroke="#4B4B4B" strokeWidth="4" strokeLinecap="round" />
      <path d="M16 36h6M29 36h6M42 36h6M16 46h6M29 46h6" stroke="#CFCFCF" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

function tile(fill: string, text: string): ReactNode {
  return (
    <>
      <rect x="4" y="6" width="56" height="54" rx="14" fill={fill} />
      <rect x="4" y="4" width="56" height="50" rx="14" fill={fill} style={{ filter: 'brightness(1.12)' }} />
      <text x="32" y="38" textAnchor="middle" fontSize={text.length > 2 ? 20 : 26} fontWeight="900" fill="#fff" fontFamily="Nunito, system-ui, sans-serif">
        {text}
      </text>
    </>
  )
}

function loop(fill: string): ReactNode {
  return (
    <>
      <circle cx="32" cy="32" r="28" fill={fill} />
      <path d="M20 30a12 12 0 0 1 21-8M44 34a12 12 0 0 1-21 8" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M42 14v9h-9M22 50v-9h9" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

/** Quita el selector de variación (U+FE0F) para buscar el dibujo. */
const keyOf = (e: string) => e.replace(/\uFE0F/g, '')

/** ¿Hay un dibujo propio para este emoji? */
export const hasSticker = (e: string) => keyOf(e) in ICONS

/** Icono propio de Kiko para un emoji; si no hay dibujo, muestra el emoji al mismo tamaño. */
/** Movimiento opcional del icono: latir, balancearse, flotar o titilar como una llama. */
export type StickerAnim = 'pulse' | 'wiggle' | 'float' | 'flicker'

const ANIM: Record<StickerAnim, { animate: TargetAndTransition; transition: Transition }> = {
  pulse: { animate: { scale: [1, 1.12, 1] }, transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } },
  wiggle: { animate: { rotate: [0, -10, 10, -6, 0] }, transition: { duration: 0.8, repeat: Infinity, repeatDelay: 1.6 } },
  float: { animate: { y: [0, -4, 0] }, transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } },
  flicker: { animate: { scaleY: [1, 1.08, 0.96, 1.05, 1], scaleX: [1, 0.96, 1.03, 0.98, 1] }, transition: { duration: 1.2, repeat: Infinity } },
}

export function Sticker({ e, size = 32, label, className = '', anim }: { e: string; size?: number; label?: string; className?: string; anim?: StickerAnim }) {
  const icon = ICONS[keyOf(e)]
  if (!icon)
    return (
      <span className={`inline-block leading-none ${className}`} style={{ fontSize: size * 0.85 }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
        {e}
      </span>
    )
  if (anim)
    return (
      <motion.span
        className={`inline-block shrink-0 align-middle ${className}`}
        style={{ width: size, height: size, transformOrigin: anim === 'flicker' ? '50% 100%' : '50% 50%' }}
        {...ANIM[anim]}
      >
        <Sticker e={e} size={size} label={label} />
      </motion.span>
    )
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`inline-block shrink-0 align-middle ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {icon}
    </svg>
  )
}

/** Texto con emojis: los que tienen dibujo propio se cambian por el icono. */
export function StickerText({ text, size = 20 }: { text: string; size?: number }) {
  const parts = text.split(/(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/u)
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 && hasSticker(p) ? <Sticker key={i} e={p} size={size} className="mx-0.5 -mt-0.5" /> : p))}
    </>
  )
}

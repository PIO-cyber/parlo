import type { CourseId } from '../../types'

const NAMES: Record<CourseId, string> = { de: 'Alemán', en: 'Inglés', code: 'Programación', chess: 'Ajedrez' }
const EMOJI: Partial<Record<CourseId, string>> = { code: '💻', chess: '♟️' }

/** Bandera dibujada en SVG: Windows no muestra los emoji de banderas (🇩🇪 aparece como «DE»). */
/** `decorative`: se oculta a lectores de pantalla cuando ya hay un texto con el nombre del curso al lado. */
export function CourseFlag({ course, size = 28, decorative = false }: { course: CourseId; size?: number; decorative?: boolean }) {
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': NAMES[course] }
  const emoji = EMOJI[course]
  if (emoji) {
    return (
      // Mismo ancho que una bandera, para que los cursos queden alineados
      <span className="inline-flex shrink-0 items-center justify-center" style={{ width: size, fontSize: size * 0.78, lineHeight: 1 }} {...a11y}>
        {emoji}
      </span>
    )
  }
  const h = Math.round(size * 0.72)
  const clip = `flag-${course}-round`
  return (
    <svg width={size} height={h} viewBox="0 0 30 21" {...a11y} className="inline-block shrink-0">
      <defs>
        <clipPath id={clip}>
          <rect width="30" height="21" rx="4" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {course === 'de' ? (
          <>
            <rect width="30" height="7" fill="#1A1A1A" />
            <rect y="7" width="30" height="7" fill="#DD0000" />
            <rect y="14" width="30" height="7" fill="#FFCE00" />
          </>
        ) : (
          // Reino Unido simplificado
          <>
            <rect width="30" height="21" fill="#012169" />
            <path d="M0 0L30 21M30 0L0 21" stroke="#fff" strokeWidth="4.2" />
            <path d="M0 0L30 21M30 0L0 21" stroke="#C8102E" strokeWidth="1.6" />
            <path d="M15 0V21M0 10.5H30" stroke="#fff" strokeWidth="7" />
            <path d="M15 0V21M0 10.5H30" stroke="#C8102E" strokeWidth="4" />
          </>
        )}
      </g>
      <rect x="0.75" y="0.75" width="28.5" height="19.5" rx="3.5" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="1.5" />
    </svg>
  )
}

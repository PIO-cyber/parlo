import type { CourseId } from '../../types'

/** Bandera dibujada en SVG: Windows no muestra los emoji de banderas (🇩🇪 aparece como «DE»). */
/** `decorative`: se oculta a lectores de pantalla cuando ya hay un texto con el nombre del curso al lado. */
export function CourseFlag({ course, size = 28, decorative = false }: { course: CourseId; size?: number; decorative?: boolean }) {
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': course === 'code' ? 'Programación' : 'Alemán' }
  if (course === 'code') {
    return (
      <span style={{ fontSize: size * 0.9, lineHeight: 1 }} {...a11y}>
        💻
      </span>
    )
  }
  const h = Math.round(size * 0.72)
  return (
    <svg width={size} height={h} viewBox="0 0 30 21" {...a11y} className="inline-block shrink-0">
      <defs>
        <clipPath id="flag-de-round">
          <rect width="30" height="21" rx="4" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-de-round)">
        <rect width="30" height="7" fill="#1A1A1A" />
        <rect y="7" width="30" height="7" fill="#DD0000" />
        <rect y="14" width="30" height="7" fill="#FFCE00" />
      </g>
      <rect x="0.75" y="0.75" width="28.5" height="19.5" rx="3.5" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="1.5" />
    </svg>
  )
}

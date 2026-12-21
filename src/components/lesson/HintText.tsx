import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { lookup } from '../../data/glossary'
import { useProgress } from '../../store/useProgress'

interface Props {
  text: string
  /** Solo subrayar lo que va entre «comillas» (para enunciados en español con palabras en alemán) */
  quotedOnly?: boolean
}

interface Open {
  word: string
  meaning: string
  x: number
  y: number
  bottom: number
}

// Una sola pista abierta a la vez en toda la app
let closeOthers: (() => void) | null = null

/** Texto con las palabras que tienen pista subrayadas; al tocarlas se ve su significado. */
export function HintText({ text, quotedOnly = false }: Props) {
  const { progress } = useProgress()
  const [open, setOpen] = useState<Open | null>(null)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(null)
    const t = window.setTimeout(() => {
      window.addEventListener('click', close)
      window.addEventListener('scroll', close, true)
      window.addEventListener('resize', close)
    })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('click', close)
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
    }
  }, [open])

  // Partes: entre «» (si quotedOnly) y, dentro, palabras y separadores
  // En programación los enunciados ya traen los términos en inglés: se subraya todo
  const onlyQuoted = quotedOnly && progress.course === 'de'
  const segments = onlyQuoted ? text.split(/(«[^»]*»)/) : [text]
  let key = 0

  return (
    <>
      {segments.map((seg) => {
        const active = !onlyQuoted || seg.startsWith('«')
        if (!active) return <span key={key++}>{seg}</span>
        return seg.split(/([\p{L}\p{N}_]+)/u).map((part) => {
          const meaning = /[\p{L}\p{N}]/u.test(part) ? lookup(progress.course, part) : undefined
          if (!meaning) return <span key={key++}>{part}</span>
          return (
            <button
              key={key++}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                const r = e.currentTarget.getBoundingClientRect()
                closeOthers?.()
                closeOthers = () => setOpen(null)
                setOpen({ word: part, meaning, x: r.left + r.width / 2, y: r.top, bottom: r.bottom })
              }}
              className="cursor-help rounded-sm underline decoration-[#AFAFAF] decoration-dotted decoration-2 underline-offset-4 hover:bg-[#DDF4FF] hover:decoration-[#1CB0F6]"
              aria-label={`${part}: ${meaning}`}
            >
              {part}
            </button>
          )
        })
      })}
      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className={`fixed z-[90] block w-max max-w-[260px] -translate-x-1/2 ${open.y < 110 ? '' : '-translate-y-full'} rounded-2xl border-2 border-[#E5E5E5] bg-white px-3 py-2 text-left text-base font-bold normal-case text-[#4B4B4B] shadow-lg`}
            style={{ left: Math.min(Math.max(open.x, 140), window.innerWidth - 140), top: open.y < 110 ? open.bottom + 8 : open.y - 8 }}
          >
            <span className="block text-sm font-extrabold text-[#1899D6]">{open.word}</span>
            {open.meaning}
          </motion.span>
        )}
      </AnimatePresence>
    </>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { Volume2 } from 'lucide-react'
import { useContext, useEffect, useId, useState } from 'react'
import { COURSES } from '../../data/course'
import { glossaryKey, lookup, lookupPhrase } from '../../data/glossary'
import { useSpeak } from '../../hooks/useSpeak'
import { HintAnswers, meaningReveals, NewWords } from '../../lib/hints'
import { useProgress } from '../../store/useProgress'

interface Props {
  text: string
  /** Solo subrayar lo que va entre «comillas» (para enunciados en español con palabras en otro idioma) */
  quotedOnly?: boolean
}

interface Open {
  key: number
  word: string
  /** Frase hecha que contiene la palabra (se muestra primero) */
  phrase?: { text: string; meaning: string }
  meaning?: string
  /** Palabra que se enseña por primera vez */
  isNew: boolean
  x: number
  bottom: number
}

// Una sola pista abierta a la vez en toda la app
let closeOthers: (() => void) | null = null

const isWord = (s: string) => /[\p{L}\p{N}]/u.test(s)

/** Texto con las palabras que tienen pista subrayadas; al tocarlas se ve su significado. */
export function HintText({ text, quotedOnly = false }: Props) {
  const { progress, markHintTipSeen } = useProgress()
  const course = COURSES[progress.course]
  const answers = useContext(HintAnswers)
  const newWords = useContext(NewWords)
  const { speak } = useSpeak()
  const tooltipId = useId()
  const [open, setOpen] = useState<Open | null>(null)
  // En los cursos de idiomas se puede oír la palabra
  const canSpeak = course.hintsQuotedOnly

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(null)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const t = window.setTimeout(() => {
      window.addEventListener('click', close)
      window.addEventListener('scroll', close, true)
      window.addEventListener('resize', close)
      window.addEventListener('keydown', onKey)
    })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('click', close)
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Las pistas que contienen la respuesta del ejercicio no se muestran
  const safe = (m: string | undefined) => (m && !meaningReveals(m, answers) ? m : undefined)

  const onlyQuoted = quotedOnly && course.hintsQuotedOnly
  const segments = onlyQuoted ? text.split(/(«[^»]*»)/) : [text]
  let key = 0

  return (
    <>
      {segments.map((seg) => {
        const active = !onlyQuoted || seg.startsWith('«')
        if (!active) return <span key={key++}>{seg}</span>
        const parts = seg.split(/([\p{L}\p{N}_]+)/u)
        // palabra anterior y siguiente (saltando separadores con solo espacios)
        const neighbor = (i: number, dir: 1 | -1) => {
          const sep = parts[i + dir]
          return sep !== undefined && /^\s+$/.test(sep) && isWord(parts[i + 2 * dir] ?? '') ? parts[i + 2 * dir] : undefined
        }
        return parts.map((part, i) => {
          if (!isWord(part)) return <span key={key++}>{part}</span>
          const next = neighbor(i, 1)
          const prev = neighbor(i, -1)
          const withNext = next ? safe(lookupPhrase(progress.course, part, next)) : undefined
          const withPrev = prev ? safe(lookupPhrase(progress.course, prev, part)) : undefined
          const phrase = withNext
            ? { text: `${part} ${next}`, meaning: withNext }
            : withPrev
              ? { text: `${prev} ${part}`, meaning: withPrev }
              : undefined
          const meaning = safe(lookup(progress.course, part))
          if (!meaning && !phrase) return <span key={key++}>{part}</span>
          const k = key++
          const isOpen = open?.key === k
          const isNew = newWords.has(glossaryKey(part))
          return (
            <button
              key={k}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                if (isOpen) return setOpen(null)
                const r = e.currentTarget.getBoundingClientRect()
                closeOthers?.()
                closeOthers = () => setOpen(null)
                markHintTipSeen()
                setOpen({ key: k, word: part, phrase, meaning, isNew, x: r.left + r.width / 2, bottom: r.bottom })
              }}
              className={`cursor-help rounded-md underline decoration-2 underline-offset-4 ${
                isNew
                  ? 'bg-[#F6EBFF] px-0.5 text-[#9B51E0] decoration-[#CE82FF] decoration-solid hover:bg-[#EBD5FF]'
                  : 'decoration-[#8A8A8A] decoration-dotted hover:bg-[#DDF4FF] hover:decoration-[#1CB0F6]'
              } ${progress.hintTipSeen ? '' : 'animate-pulse'} ${!progress.hintTipSeen && !isNew ? 'bg-[#DDF4FF]' : ''}`}
              aria-label={`${part}${isNew ? ', palabra nueva' : ''}, ver traducción`}
              aria-expanded={isOpen}
              aria-describedby={isOpen ? tooltipId : undefined}
            >
              {part}
            </button>
          )
        })
      })}
      <AnimatePresence>
        {open && (
          <motion.span
            id={tooltipId}
            role="tooltip"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            // Siempre debajo de la palabra para no tapar el enunciado
            className={`fixed z-[90] block w-max max-w-[260px] -translate-x-1/2 rounded-2xl border-2 ${open.isNew ? 'border-[#CE82FF]' : 'border-[#E5E5E5]'} bg-white px-3 py-2 text-left text-base font-bold normal-case text-[#4B4B4B] shadow-lg`}
            style={{ left: Math.min(Math.max(open.x, 140), window.innerWidth - 140), top: open.bottom + 8 }}
          >
            {open.isNew && (
              <span className="mb-1 inline-block rounded-md bg-[#9B51E0] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white">
                ✨ Palabra nueva
              </span>
            )}
            {open.phrase && (
              <span className="mb-1 block">
                <span className="block text-sm font-extrabold text-[#1899D6]">{open.phrase.text}</span>
                {open.phrase.meaning}
              </span>
            )}
            {open.meaning && (
              <span className="block">
                <span className="flex items-center gap-1 text-sm font-extrabold text-[#1899D6]">
                  {open.word}
                </span>
                {open.meaning}
              </span>
            )}
            {canSpeak && (
              <button
                type="button"
                onClick={() => speak(open.phrase?.text ?? open.word, course.speechLang)}
                className="mt-1.5 flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-sm font-extrabold text-[#1CB0F6] hover:bg-[#DDF4FF]"
                aria-label={`Escuchar «${open.phrase?.text ?? open.word}»`}
              >
                <Volume2 size={16} /> Escuchar
              </button>
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </>
  )
}

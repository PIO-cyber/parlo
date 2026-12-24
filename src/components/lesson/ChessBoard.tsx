import { useState } from 'react'
import type { Exercise } from '../../types'
import { HintText } from './HintText'

type BoardExercise = Extract<Exercise, { kind: 'board' }>

const FILES = 'abcdefgh'
const GLYPH: Record<string, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
const NAME: Record<string, string> = { k: 'rey', q: 'dama', r: 'torre', b: 'alfil', n: 'caballo', p: 'peón' }

/** Lee el primer campo de un FEN y devuelve un mapa casilla → pieza («e1» → «K»). */
export function parseFen(fen: string): Record<string, string> {
  const out: Record<string, string> = {}
  fen
    .split(' ')[0]
    .split('/')
    .forEach((row, i) => {
      let f = 0
      for (const ch of row) {
        if (/\d/.test(ch)) f += Number(ch)
        else out[`${FILES[f++]}${8 - i}`] = ch
      }
    })
  return out
}

const FEMININE = new Set(['q', 'r'])
export const pieceName = (p: string) => {
  const t = p.toLowerCase()
  const white = p === p.toUpperCase()
  return `${NAME[t]} ${FEMININE.has(t) ? (white ? 'blanca' : 'negra') : white ? 'blanco' : 'negro'}`
}

interface Props {
  exercise: BoardExercise
  disabled: boolean
  /** Tras un error se marca en verde la casilla (o jugada) correcta */
  wrong?: boolean
  /** Respuesta: casilla («e4») o jugada («e2e4»); null si aún no hay */
  onChange: (answer: string | null) => void
}

/** Tablero de ajedrez para tocar una casilla o mover una pieza. */
export function ChessBoard({ exercise, disabled, wrong = false, onChange }: Props) {
  const pieces = parseFen(exercise.fen)
  const [from, setFrom] = useState<string | null>(null)
  const [to, setTo] = useState<string | null>(null)

  const tap = (sq: string) => {
    if (disabled) return
    if (exercise.mode === 'square') {
      setFrom(sq)
      onChange(sq)
      return
    }
    // Modo jugada: primero una pieza, luego su destino
    const select = (q: string | null) => {
      setFrom(q)
      setTo(null)
      onChange(null)
    }
    if (to || !from) return select(pieces[sq] ? sq : null)
    if (sq === from) return select(null)
    if (isSameColor(pieces[from], pieces[sq])) return select(sq)
    setTo(sq)
    onChange(from + sq)
  }

  // Si hay jugada elegida, la pieza se dibuja ya en su destino
  const shown = { ...pieces }
  if (from && to) {
    shown[to] = pieces[from]
    delete shown[from]
  }

  return (
    <div>
      <h2 className="mb-5 text-2xl font-extrabold text-[#4B4B4B]">
        <HintText text={exercise.prompt} />
      </h2>
      <div className="mx-auto w-full max-w-[360px]">
        <div className="grid grid-cols-8 overflow-hidden rounded-xl border-4 border-[#8B5A2B]" role="grid" aria-label="Tablero de ajedrez">
          {Array.from({ length: 64 }).map((_, i) => {
            const rank = 8 - Math.floor(i / 8)
            const file = FILES[i % 8]
            const sq = `${file}${rank}`
            const light = (i + Math.floor(i / 8)) % 2 === 0
            const p = shown[sq]
            const sel = sq === from || sq === to
            const good = wrong && (exercise.mode === 'square' ? sq === exercise.answer[0] : sq === exercise.answer[0].slice(0, 2) || sq === exercise.answer[0].slice(2, 4))
            return (
              <button
                key={sq}
                type="button"
                onClick={() => tap(sq)}
                disabled={disabled}
                aria-label={`${sq}${p ? `, ${pieceName(p)}` : ''}${good ? ', respuesta correcta' : ''}`}
                aria-pressed={sel}
                className={`relative flex aspect-square items-center justify-center text-[min(9vw,36px)] leading-none ${
                  light ? 'bg-[#F0D9B5]' : 'bg-[#B58863]'
                } ${good ? 'ring-4 ring-inset ring-[#58CC02] after:absolute after:inset-0 after:bg-[#58CC02]/35' : sel ? `ring-4 ring-inset ${wrong ? 'ring-[#FF4B4B]' : 'ring-[#1CB0F6]'}` : ''} ${disabled ? '' : 'hover:brightness-110'}`}
              >
                {p && (
                  <span
                    aria-hidden
                    style={
                      p === p.toUpperCase()
                        ? { color: '#FFFFFF', textShadow: '0 0 2px #000, 0 0 1px #000, 0 1px 2px #0008' }
                        : { color: '#1A1A1A' }
                    }
                  >
                    {GLYPH[p.toLowerCase()]}
                  </span>
                )}
                {i % 8 === 0 && (
                  <span aria-hidden className={`absolute left-0.5 top-0 text-[10px] font-extrabold ${light ? 'text-[#B58863]' : 'text-[#F0D9B5]'}`}>
                    {rank}
                  </span>
                )}
                {rank === 1 && (
                  <span aria-hidden className={`absolute bottom-0 right-0.5 text-[10px] font-extrabold ${light ? 'text-[#B58863]' : 'text-[#F0D9B5]'}`}>
                    {file}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <p className="mt-3 text-center text-sm font-bold text-[#6B6B6B]">
          {exercise.mode === 'square'
            ? from
              ? `Casilla elegida: ${from}`
              : 'Toca una casilla'
            : to
              ? `Jugada: ${from} → ${to}`
              : from
                ? `${pieceName(pieces[from])} en ${from}: ahora toca su destino`
                : 'Toca la pieza que quieres mover'}
        </p>
      </div>
    </div>
  )
}

function isSameColor(a?: string, b?: string) {
  if (!a || !b) return false
  return (a === a.toUpperCase()) === (b === b.toUpperCase())
}

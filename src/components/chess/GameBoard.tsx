import { Chess, type Square } from 'chess.js'
import { useMemo, useState } from 'react'
import { pieceName } from '../lesson/ChessBoard'

const FILES = 'abcdefgh'
const GLYPH: Record<string, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }

export type MarkColor = 'good' | 'missed' | 'mistake'
const MARK_RING: Record<MarkColor, string> = { good: '#58CC02', missed: '#FFC800', mistake: '#FF4B4B' }

interface Props {
  fen: string
  /** Puede mover el jugador (blancas) */
  interactive: boolean
  lastMove?: { from: string; to: string } | null
  /** Pista: primero la pieza, luego también la casilla */
  hint?: { from: string; to?: string } | null
  /** Color de la jugada en la revisión */
  mark?: MarkColor | null
  onMove?: (from: Square, to: Square) => void
}

/** Tablero para jugar: muestra las jugadas legales de la pieza elegida. */
export function GameBoard({ fen, interactive, lastMove, hint, mark, onMove }: Props) {
  const chess = useMemo(() => new Chess(fen), [fen])
  const [sel, setSel] = useState<Square | null>(null)
  const targets = useMemo(
    () => (sel ? new Set(chess.moves({ square: sel, verbose: true }).map((m) => m.to as string)) : new Set<string>()),
    [chess, sel],
  )
  const checkSq = chess.inCheck() ? chess.board().flat().find((p) => p?.type === 'k' && p.color === chess.turn())?.square : undefined

  const tap = (sq: Square) => {
    if (!interactive) return
    const p = chess.get(sq)
    if (sel && targets.has(sq)) {
      setSel(null)
      onMove?.(sel, sq)
      return
    }
    setSel(p && p.color === 'w' && sq !== sel ? sq : null)
  }

  return (
    <div className="mx-auto w-full max-w-[420px]">
      <div className="grid grid-cols-8 overflow-hidden rounded-xl border-4 border-[#8B5A2B]" role="grid" aria-label="Tablero de la partida">
        {Array.from({ length: 64 }).map((_, i) => {
          const rank = 8 - Math.floor(i / 8)
          const file = FILES[i % 8]
          const sq = `${file}${rank}` as Square
          const light = (i + Math.floor(i / 8)) % 2 === 0
          const p = chess.get(sq)
          const ch = p ? (p.color === 'w' ? p.type.toUpperCase() : p.type) : null
          const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq)
          const isHint = hint && (hint.from === sq || hint.to === sq)
          const isTarget = targets.has(sq)
          let bg = light ? '#F0D9B5' : '#B58863'
          if (isLast) bg = light ? '#F6EB72' : '#DCC34B'
          if (sq === checkSq) bg = '#FF6B6B'
          return (
            <button
              key={sq}
              type="button"
              onClick={() => tap(sq)}
              disabled={!interactive}
              aria-label={`${sq}${ch ? `, ${pieceName(ch)}` : ''}${isTarget ? ', se puede mover aquí' : ''}`}
              aria-pressed={sel === sq}
              className="relative flex aspect-square items-center justify-center text-[min(10vw,42px)] leading-none"
              style={{
                backgroundColor: bg,
                boxShadow:
                  sel === sq
                    ? 'inset 0 0 0 4px #1CB0F6'
                    : isHint
                      ? 'inset 0 0 0 4px #CE82FF'
                      : mark && lastMove?.to === sq
                        ? `inset 0 0 0 4px ${MARK_RING[mark]}`
                        : undefined,
              }}
            >
              {ch && (
                <span
                  aria-hidden
                  style={
                    p!.color === 'w'
                      ? { color: '#FFFFFF', textShadow: '0 0 2px #000, 0 0 1px #000, 0 1px 2px #0008' }
                      : { color: '#1A1A1A' }
                  }
                >
                  {GLYPH[p!.type]}
                </span>
              )}
              {isTarget && (
                <span
                  aria-hidden
                  className={`absolute rounded-full ${p ? 'inset-1 border-4 border-black/25' : 'h-1/4 w-1/4 bg-black/25'}`}
                />
              )}
              {i % 8 === 0 && (
                <span aria-hidden className={`absolute left-0.5 top-0 text-[10px] font-extrabold ${light ? 'text-[#8B5A2B]' : 'text-[#F0D9B5]'}`}>
                  {rank}
                </span>
              )}
              {rank === 1 && (
                <span aria-hidden className={`absolute bottom-0 right-0.5 text-[10px] font-extrabold ${light ? 'text-[#8B5A2B]' : 'text-[#F0D9B5]'}`}>
                  {file}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

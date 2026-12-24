import { Chess, type Square } from 'chess.js'
import { Avatar, slotsForOutfit } from '../wardrobe/Avatar'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { Flag, Lightbulb, Undo2, X, Zap } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { scenario as findScenario } from '../../data/chessGames'
import { hangingWarning, KIKO_LEVELS, type ReviewedMove, sanEs } from '../../lib/chessAi'
import { engine } from '../../lib/engine'
import { sounds } from '../../lib/sounds'
import { useProgress, kikoFor } from '../../store/useProgress'
import type { GameResult, GameReward } from '../../types'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'
import { GameBoard } from './GameBoard'

// ── Partida guardada (para seguir donde quedaste) ──────────────────────────
const SAVE_KEY = 'parlo-chess-game-v1'
export interface SavedGame {
  scenarioId: string
  startFen: string
  sans: string[]
  level: number
}
export function loadSavedGame(): SavedGame | null {
  try {
    const g = JSON.parse(localStorage.getItem(SAVE_KEY) ?? 'null')
    if (g && typeof g.scenarioId === 'string' && typeof g.startFen === 'string' && Array.isArray(g.sans) && typeof g.level === 'number') {
      new Chess(g.startFen) // lanza si el FEN no es válido
      return g
    }
  } catch {
    /* partida dañada: se ignora */
  }
  return null
}
const saveGame = (g: SavedGame) => localStorage.setItem(SAVE_KEY, JSON.stringify(g))
export const clearSavedGame = () => localStorage.removeItem(SAVE_KEY)

/** Repite las jugadas desde la posición inicial; descarta las que no sean legales. */
function replay(startFen: string, sans: string[]) {
  const chess = new Chess(startFen)
  const fens = [chess.fen()]
  const ok: string[] = []
  const moves: { from: string; to: string; promotion?: string }[] = []
  /** Piezas comidas por cada bando */
  const taken: { w: string[]; b: string[] } = { w: [], b: [] }
  for (const san of sans) {
    try {
      const m = chess.move(san)
      ok.push(m.san)
      moves.push({ from: m.from, to: m.to, promotion: m.promotion })
      if (m.captured) taken[m.color].push(m.captured)
      fens.push(chess.fen())
    } catch {
      break
    }
  }
  return { chess, fens, sans: ok, moves, taken }
}

const MARK_STYLE = {
  good: 'border-[#58CC02] bg-[#D7FFB8] text-[#3D8A00]',
  missed: 'border-[#FFC800] bg-[#FFF5D6] text-[#8A6A00]',
  mistake: 'border-[#FF4B4B] bg-[#FFDFE0] text-[#C21F1F]',
}
const MARK_LABEL = { good: 'Buena jugada', missed: 'Oportunidad perdida', mistake: 'Error' }

const NAME: Record<string, string> = { p: 'peón', n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey' }
const GLYPH: Record<string, string> = { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' }
const POINTS: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
const ORDER = 'qrbnp'
const sortTaken = (l: string[]) => [...l].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b))
const points = (l: string[]) => l.reduce((n, p) => n + POINTS[p], 0)

/** Fila de piezas comidas con la ventaja de material */
function Captured({ who, pieces, adv, white }: { who: string; pieces: string[]; adv: number; white: boolean }) {
  return (
    <div className="flex min-h-7 items-center gap-2 text-sm font-extrabold text-[#6B6B6B]" aria-label={`${who.includes('Tú') ? 'Comiste' : 'Kiko comió'}: ${pieces.map((p) => NAME[p]).join(', ') || 'nada'}`}>
      <span className="w-14 shrink-0">{who}</span>
      <span className={`flex flex-wrap text-lg leading-none ${white ? 'text-[#3C3C3C]' : 'text-[#9A9A9A]'}`} aria-hidden>
        {sortTaken(pieces).map((p, i) => (
          <span key={i}>{GLYPH[p]}</span>
        ))}
      </span>
      {adv > 0 && <span className="rounded-lg bg-[#D7FFB8] px-1.5 text-xs text-[#3D8A00]">+{adv}</span>}
    </div>
  )
}

interface Props {
  scenarioId: string
  /** Posición inicial (si no, la del escenario) */
  startFen?: string
  /** Partida guardada que se retoma */
  resume?: SavedGame
  onExit: () => void
  /** Nueva partida (otra vez, o repetir desde una jugada de la revisión) */
  onRestart: (scenarioId: string, fen?: string) => void
}

export function GameScreen({ scenarioId, startFen: fenProp, resume, onExit, onRestart }: Props) {
  const { progress, finishChessGame, addXp } = useProgress()
  const sc = findScenario(scenarioId) ?? findScenario('full')!
  const startFen = resume?.startFen ?? fenProp ?? sc.fen
  const [level] = useState(resume?.level ?? kikoFor(progress, sc.id).level)
  const [sans, setSans] = useState<string[]>(resume?.sans ?? [])
  const [thinking, setThinking] = useState(false)
  const [hint, setHint] = useState<{ from: string; to: string; stage: 1 | 2; fen: string } | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [result, setResult] = useState<{ result: GameResult; reason: string; reward: GameReward; resigned: boolean } | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [review, setReview] = useState<ReviewedMove[] | null>(null)
  const [reviewSel, setReviewSel] = useState<number | null>(null)
  const [confirmResign, setConfirmResign] = useState(false)
  const [reaction, setReaction] = useState<string | null>(null)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [promo, setPromo] = useState<{ from: Square; to: Square } | null>(null)
  const finished = useRef(false)

  const game = useMemo(() => replay(startFen, sans), [startFen, sans])
  const { chess, fens } = game
  const fen = fens[fens.length - 1]
  const last = game.moves[game.moves.length - 1] ?? null
  const kikoInfo = KIKO_LEVELS[level - 1]
  const playerToMove = chess.turn() === 'w'

  // Guardar la partida en curso
  useEffect(() => {
    if (!result) saveGame({ scenarioId, startFen, sans: game.sans, level })
  }, [scenarioId, startFen, game.sans, level, result])

  // ¿Terminó?
  useEffect(() => {
    if (finished.current) return
    let r: { result: GameResult; reason: string } | null = null
    if (sc.goal === 'promote' && last?.promotion && chess.turn() === 'b') r = { result: 'win', reason: '¡Coronaste tu peón!' }
    else if (chess.isCheckmate()) r = chess.turn() === 'b' ? { result: 'win', reason: '¡Jaque mate!' } : { result: 'loss', reason: 'Kiko te dio jaque mate.' }
    else if (chess.isStalemate()) r = { result: 'draw', reason: 'Ahogado: el rey no tiene jugadas y no está en jaque.' }
    else if (chess.isDraw()) r = { result: 'draw', reason: 'Tablas.' }
    if (r) end(r.result, r.reason)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen])

  function end(res: GameResult, reason: string, resigned = false) {
    if (finished.current) return
    finished.current = true
    clearSavedGame()
    const reward = finishChessGame(res, scenarioId, resigned)
    setResult({ result: res, reason, reward, resigned })
    setReaction(null)
    setHint(null)
    setWarning(null)
    if (res === 'win') {
      sounds.fanfare()
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } })
    } else sounds.hangup()
    window.setTimeout(() => setShowResult(true), res === 'win' ? 900 : 500)
  }

  // Turno de Kiko
  useEffect(() => {
    if (playerToMove || finished.current || chess.isGameOver()) return
    setThinking(true)
    let cancelled = false
    const t = window.setTimeout(async () => {
      const m = await engine.kiko(fen, level, fens)
      if (cancelled) return
      setThinking(false)
      if (!m || finished.current) return
      sounds.click()
      const next = [...game.sans, m.san]
      setSans(next)
      const after = replay(startFen, next)
      const cap = new Chess(fen).move(m.san).captured
      setReaction(cap ? `¡Ñam! Me comí tu ${NAME[cap]}.` : m.san.includes('+') ? '¡Jaque! A ver cómo sales de esta.' : null)
      if (!after.chess.isGameOver()) setWarning(hangingWarning(after.fens[after.fens.length - 1]))
    }, 450)
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen])

  const onMove = (from: Square, to: Square, promotion?: string) => {
    // Peón que llega a la última fila: elige en qué se convierte
    const piece = chess.get(from)
    if (!promotion && piece?.type === 'p' && to[1] === '8') {
      setPromo({ from, to })
      return
    }
    try {
      const c = new Chess(fen)
      const m = c.move({ from, to, promotion: promotion ?? 'q' })
      sounds.click()
      setHint(null)
      setWarning(null)
      setReaction(m.captured ? `¡Ay, mi ${NAME[m.captured]}! Buena captura.` : m.san.includes('+') ? '¡Uy, jaque! Tengo que proteger a mi rey.' : null)
      setSans([...game.sans, m.san])
    } catch {
      /* jugada ilegal: el tablero solo ofrece legales */
    }
  }

  const askHint = () => {
    if (hint && hint.fen === fen) {
      setHint({ ...hint, stage: 2 })
      return
    }
    setThinking(true)
    setHintsUsed((n) => n + 1)
    void engine.hint(fen, fens).then((m) => {
      setThinking(false)
      if (m) setHint({ from: m.from, to: m.to, stage: 1, fen })
    })
  }

  const undo = () => {
    // deshace tu jugada y la respuesta de Kiko
    const n = chess.turn() === 'w' ? 2 : 1
    setSans(game.sans.slice(0, Math.max(0, game.sans.length - n)))
    setHint(null)
    setWarning(null)
    setReaction(null)
  }

  const startReview = () => {
    setShowResult(false)
    if (!result?.resigned) addXp(5)
    const list: ReviewedMove[] = []
    setReview([])
    const whiteFirst = new Chess(startFen).turn() === 'w'
    const idx = game.sans.map((_, i) => i).filter((i) => (i % 2 === 0) === whiteFirst)
    // Jugada a jugada en segundo plano; la lista se va llenando
    const step = async (k: number) => {
      if (k >= idx.length) return
      list.push(await engine.review(fens, game.sans, idx[k]))
      setReview([...list])
      if (k === 0) setReviewSel(idx[0])
      void step(k + 1)
    }
    void step(0)
  }

  const kikoBubble = result
    ? result.reason
    : thinking
      ? 'Mmm… déjame pensar 🤔'
      : warning
        ? warning
        : reaction && !hint
          ? reaction
          : hint
          ? hint.stage === 1
            ? `Mueve tu ${NAME[chess.get(hint.from as Square)?.type ?? 'p']} de ${hint.from}.`
            : `${['q', 'r'].includes(chess.get(hint.from as Square)?.type ?? '') ? 'Llévala' : 'Llévalo'} a ${hint.to}.`
          : chess.inCheck() && playerToMove
            ? '¡Jaque! Protege a tu rey.'
            : sans.length === 0
              ? sc.description
              : 'Tu turno.'

  // ── Vista de revisión ──
  const selected = review?.find((r) => r.index === reviewSel) ?? null
  const reviewFen = selected ? fens[selected.index + 1] : fen
  const reviewLast = selected ? game.moves[selected.index] : last
  const selPos = review ? review.findIndex((r) => r.index === reviewSel) : -1
  const reviewDone = !!review && review.length >= Math.ceil(game.sans.length / 2)
  const count = (m: 'good' | 'missed' | 'mistake') => review?.filter((r) => r.mark === m).length ?? 0
  const accuracy = review && review.length ? Math.round((review.filter((r) => r.mark !== 'mistake' && r.mark !== 'missed').length / review.length) * 100) : 0
  const whiteStarts = new Chess(startFen).turn() === 'w'
  const myMoves = game.sans.filter((_, i) => (i % 2 === 0) === whiteStarts).length
  const wPts = points(game.taken.w)
  const bPts = points(game.taken.b)
  // Lista de jugadas en parejas (blancas, negras)
  const pairs: [string, string | undefined][] = []
  const shown = game.sans.map(sanEs)
  const padded = whiteStarts ? shown : ['…', ...shown]
  for (let i = 0; i < padded.length; i += 2) pairs.push([padded[i], padded[i + 1]])

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 pt-4">
        <button
          onClick={onExit}
          className="text-[#6B6B6B] hover:text-[#4B4B4B]"
          aria-label="Salir (la partida queda guardada)"
          title="Salir (la partida queda guardada)"
        >
          <X size={28} strokeWidth={3} />
        </button>
        <p className="flex-1 truncate text-lg font-extrabold text-[#4B4B4B]">
          {sc.emoji} {sc.title}
        </p>
        <span className="whitespace-nowrap rounded-xl bg-[#F3E5FF] px-2 py-1 text-xs font-extrabold uppercase text-[#8E44C4]">
          Kiko nv. {level} · {kikoInfo.name}
        </span>
      </div>

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl px-4 py-4">
          {/* Kiko */}
          {/* Alto fijo: así el tablero no salta cuando cambia el mensaje (p. ej. mientras Kiko piensa) */}
          <div className="mb-4 flex min-h-[5.5rem] items-center gap-3">
            <span aria-hidden className="shrink-0">
              <Avatar
                size={72}
                slots={slotsForOutfit(progress.equippedOutfit)}
                pose={thinking ? 'think' : result ? (result.result === 'loss' ? 'wave' : result.result === 'win' ? 'sad' : 'idle') : 'idle'}
              />
            </span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={review ? `r${reviewSel}` : kikoBubble}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                role="status"
                className={`line-clamp-3 flex-1 rounded-2xl border-2 px-4 py-2 font-extrabold ${
                  warning && !review ? 'border-[#FF9600] bg-[#FFF3E0] text-[#B35F00]' : 'border-[#E5E5E5] text-[#4B4B4B]'
                }`}
              >
                {review ? (selected ? selected.comment : 'Analizando la partida…') : kikoBubble}
              </motion.p>
            </AnimatePresence>
          </div>

          {!review && <Captured who="🦊 Kiko" pieces={game.taken.b} adv={bPts - wPts} white={false} />}
          <GameBoard
            key={review ? 'review' : 'play'}
            fen={review ? reviewFen : fen}
            interactive={!review && !result && playerToMove && !thinking}
            lastMove={review ? reviewLast : last}
            hint={!review && hint && hint.fen === fen ? { from: hint.from, to: hint.stage === 2 ? hint.to : undefined } : null}
            mark={review ? (selected?.mark ?? null) : null}
            onMove={(f, t) => onMove(f, t)}
          />
          {!review && <Captured who="🙂 Tú" pieces={game.taken.w} adv={wPts - bPts} white />}

          {!review && pairs.length > 0 && (
            <div className="mt-3 rounded-2xl border-2 border-[#E5E5E5] p-2">
              <p className="mb-1 px-1 text-xs font-extrabold uppercase text-[#6B6B6B]">Jugadas · {pairs.length}</p>
              <ol className="flex max-h-20 flex-wrap gap-x-3 gap-y-1 overflow-y-auto font-mono text-sm font-bold text-[#4B4B4B]">
                {pairs.map(([w, b], i) => (
                  <li key={i}>
                    <span className="text-[#AFAFAF]">{i + 1}.</span> {w} {b ?? ''}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {review ? (
            <div className="mt-5">
              {reviewDone && review.length > 0 && (
                <div className="mb-4 grid grid-cols-4 gap-2 text-center">
                  <div className="rounded-xl bg-[#DDF4FF] p-2">
                    <p className="text-xl font-extrabold text-[#1899D6]">{accuracy}%</p>
                    <p className="text-[11px] font-extrabold uppercase text-[#1899D6]">Precisión</p>
                  </div>
                  <div className="rounded-xl bg-[#D7FFB8] p-2">
                    <p className="text-xl font-extrabold text-[#3D8A00]">{count('good')}</p>
                    <p className="text-[11px] font-extrabold uppercase text-[#3D8A00]">Buenas</p>
                  </div>
                  <div className="rounded-xl bg-[#FFF5D6] p-2">
                    <p className="text-xl font-extrabold text-[#8A6A00]">{count('missed')}</p>
                    <p className="text-[11px] font-extrabold uppercase text-[#8A6A00]">Perdidas</p>
                  </div>
                  <div className="rounded-xl bg-[#FFDFE0] p-2">
                    <p className="text-xl font-extrabold text-[#C21F1F]">{count('mistake')}</p>
                    <p className="text-[11px] font-extrabold uppercase text-[#C21F1F]">Errores</p>
                  </div>
                </div>
              )}
              <div className="mb-3 flex items-center justify-center gap-3">
                <Button3D variant="secondary" size="sm" disabled={selPos <= 0} onClick={() => setReviewSel(review[selPos - 1].index)} aria-label="Jugada anterior">
                  ◀
                </Button3D>
                <span className="min-w-24 text-center font-mono font-extrabold text-[#4B4B4B]">
                  {selected ? `${Math.floor((selected.index + (whiteStarts ? 0 : 1)) / 2) + 1}. ${sanEs(selected.san)}` : '—'}
                </span>
                <Button3D variant="secondary" size="sm" disabled={selPos < 0 || selPos >= review.length - 1} onClick={() => setReviewSel(review[selPos + 1].index)} aria-label="Jugada siguiente">
                  ▶
                </Button3D>
              </div>
              <p className="mb-2 text-sm font-extrabold uppercase text-[#6B6B6B]">
                Tus jugadas {review.length < Math.ceil(game.sans.length / 2) && `· analizando ${review.length}/${Math.ceil(game.sans.length / 2)}`}
              </p>
              <div className="flex flex-wrap gap-2">
                {review.map((r) => (
                  <button
                    key={r.index}
                    onClick={() => setReviewSel(r.index)}
                    aria-pressed={reviewSel === r.index}
                    aria-label={`Jugada ${Math.floor(r.index / 2) + 1}: ${sanEs(r.san)}${r.mark ? `, ${MARK_LABEL[r.mark]}` : ''}`}
                    className={`rounded-xl border-2 px-2.5 py-1 font-mono text-sm font-extrabold ${
                      r.mark ? MARK_STYLE[r.mark] : 'border-[#E5E5E5] text-[#4B4B4B]'
                    } ${reviewSel === r.index ? 'ring-2 ring-[#1CB0F6] ring-offset-1' : ''}`}
                  >
                    {Math.floor(r.index / 2) + 1}. {sanEs(r.san)}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs font-bold text-[#6B6B6B]">
                <span className="text-[#3D8A00]">■</span> buena · <span className="text-[#8A6A00]">■</span> oportunidad perdida ·{' '}
                <span className="text-[#C21F1F]">■</span> error
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {selected && selected.mark !== 'good' && (
                  <Button3D variant="purple" onClick={() => onRestart(scenarioId, selected.fenBefore)}>
                    Repetir esta jugada
                  </Button3D>
                )}
                <Button3D variant="secondary" onClick={onExit}>
                  Terminar
                </Button3D>
              </div>
            </div>
          ) : (
            !result && (
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button3D variant="gold" size="sm" onClick={askHint} disabled={!playerToMove || thinking} className="flex items-center gap-1.5">
                  <Lightbulb size={16} /> {hint && hint.fen === fen && hint.stage === 1 ? 'Más pista' : 'Pista'}
                </Button3D>
                {level <= 2 && (
                  <Button3D variant="secondary" size="sm" onClick={undo} disabled={!playerToMove || thinking || sans.length === 0} className="flex items-center gap-1.5">
                    <Undo2 size={16} /> Deshacer
                  </Button3D>
                )}
                <Button3D variant="secondary" size="sm" onClick={() => setConfirmResign(true)} className="flex items-center gap-1.5">
                  <Flag size={16} /> Rendirse
                </Button3D>
              </div>
            )
          )}
          {!review && !result && (
            <p className="mt-4 text-center text-xs font-bold text-[#6B6B6B]">
              Las partidas no quitan vidas. Si sales, la partida queda guardada.
            </p>
          )}
          {result && !review && !showResult && (
            <div className="mt-5 flex justify-center">
              <Button3D onClick={() => setShowResult(true)}>Ver resultado</Button3D>
            </div>
          )}
        </div>
      </main>

      {/* Resultado */}
      <Modal open={showResult && !!result} onClose={() => setShowResult(false)}>
        {result && (
          <div className="text-center">
            <p className="text-6xl">{result.result === 'win' ? '🏆' : result.result === 'draw' ? '🤝' : '🦊'}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-[#4B4B4B]">
              {result.result === 'win' ? '¡Ganaste!' : result.result === 'draw' ? 'Tablas' : 'Ganó Kiko'}
            </h2>
            <p className="mt-1 font-bold text-[#6B6B6B]">{result.reason}</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border-2 border-[#E5E5E5] p-2">
                <p className="text-lg font-extrabold text-[#4B4B4B]">{myMoves}</p>
                <p className="text-[11px] font-extrabold uppercase text-[#6B6B6B]">Jugadas</p>
              </div>
              <div className="rounded-xl border-2 border-[#E5E5E5] p-2">
                <p className="text-lg font-extrabold text-[#4B4B4B]">{game.taken.w.length}</p>
                <p className="text-[11px] font-extrabold uppercase text-[#6B6B6B]">Capturas</p>
              </div>
              <div className="rounded-xl border-2 border-[#E5E5E5] p-2">
                <p className="text-lg font-extrabold text-[#4B4B4B]">{hintsUsed}</p>
                <p className="text-[11px] font-extrabold uppercase text-[#6B6B6B]">Pistas</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {result.resigned ? (
                <span className="rounded-xl bg-[#F0F0F0] px-3 py-1.5 font-extrabold text-[#6B6B6B]">Sin XP por rendirte</span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-xl bg-[#FFF5D6] px-3 py-1.5 font-extrabold text-[#A07800]">
                  <Zap size={18} fill="currentColor" /> +{result.reward.xp} XP
                </span>
              )}
              {result.reward.gems > 0 && (
                <span className="rounded-xl bg-[#DDF4FF] px-3 py-1.5 font-extrabold text-[#1899D6]">+{result.reward.gems} 💎</span>
              )}
              {result.reward.piece && (
                <span className="rounded-xl bg-[#F3E5FF] px-3 py-1.5 font-extrabold text-[#8E44C4]">
                  {result.reward.piece.emoji} {result.reward.piece.name}
                </span>
              )}
            </div>
            {result.reward.levelChange !== 0 && (
              <p className="mt-3 font-extrabold text-[#8E44C4]">
                {result.reward.levelChange > 0
                  ? `¡Kiko sube al nivel ${result.reward.level}! Ahora juega mejor.`
                  : `Kiko baja al nivel ${result.reward.level} para que practiques.`}
              </p>
            )}
            <div className="mt-6 grid gap-3">
              <Button3D variant="blue" onClick={startReview} disabled={game.sans.length === 0}>
                {result.resigned ? 'Revisar la partida' : 'Revisar la partida (+5 XP)'}
              </Button3D>
              <Button3D onClick={() => onRestart(scenarioId)}>Jugar otra vez</Button3D>
              <Button3D variant="secondary" onClick={onExit}>
                Salir
              </Button3D>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!promo} onClose={() => setPromo(null)}>
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#4B4B4B]">¡Tu peón corona!</h2>
          <p className="mt-1 font-bold text-[#6B6B6B]">¿En qué pieza lo conviertes?</p>
          <div className="mt-5 grid grid-cols-4 gap-2">
            {(['q', 'r', 'b', 'n'] as const).map((p) => (
              <button
                key={p}
                onClick={() => {
                  const m = promo!
                  setPromo(null)
                  onMove(m.from, m.to, p)
                }}
                className="rounded-2xl border-2 border-b-4 border-[#E5E5E5] py-3 hover:bg-[#F7F7F7]"
                aria-label={NAME[p]}
              >
                <span className="block text-4xl text-[#3C3C3C]">{GLYPH[p].replace('♛', '♕').replace('♜', '♖').replace('♝', '♗').replace('♞', '♘')}</span>
                <span className="text-xs font-extrabold capitalize text-[#6B6B6B]">{NAME[p]}</span>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      <Modal open={confirmResign} onClose={() => setConfirmResign(false)}>
        <div className="text-center">
          <p className="text-6xl">🏳️</p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#4B4B4B]">¿Te rindes?</h2>
          <p className="mt-2 font-bold text-[#6B6B6B]">Cuenta como derrota y <strong>no ganas XP</strong>. ¡Mejor intenta terminarla, aunque pierdas te llevas XP!</p>
          <div className="mt-6 grid gap-3">
            <Button3D onClick={() => setConfirmResign(false)}>Seguir jugando</Button3D>
            <Button3D
              variant="secondary"
              onClick={() => {
                setConfirmResign(false)
                end('loss', 'Te rendiste. ¡La próxima será!', true)
              }}
            >
              Rendirme
            </Button3D>
          </div>
        </div>
      </Modal>
    </div>
  )
}

import { Chess, type Square } from 'chess.js'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { Flag, Lightbulb, Undo2, X, Zap } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { scenario as findScenario } from '../../data/chessGames'
import { hangingWarning, KIKO_LEVELS, type ReviewedMove } from '../../lib/chessAi'
import { engine } from '../../lib/engine'
import { sounds } from '../../lib/sounds'
import { useProgress } from '../../store/useProgress'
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
  for (const san of sans) {
    try {
      const m = chess.move(san)
      ok.push(m.san)
      moves.push({ from: m.from, to: m.to, promotion: m.promotion })
      fens.push(chess.fen())
    } catch {
      break
    }
  }
  return { chess, fens, sans: ok, moves }
}

const MARK_STYLE = {
  good: 'border-[#58CC02] bg-[#D7FFB8] text-[#3D8A00]',
  missed: 'border-[#FFC800] bg-[#FFF5D6] text-[#8A6A00]',
  mistake: 'border-[#FF4B4B] bg-[#FFDFE0] text-[#C21F1F]',
}
const MARK_LABEL = { good: 'Buena jugada', missed: 'Oportunidad perdida', mistake: 'Error' }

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
  const [level] = useState(resume?.level ?? progress.kiko.level)
  const [sans, setSans] = useState<string[]>(resume?.sans ?? [])
  const [thinking, setThinking] = useState(false)
  const [hint, setHint] = useState<{ from: string; to: string; stage: 1 | 2; fen: string } | null>(null)
  const [warning, setWarning] = useState<string | null>(null)
  const [result, setResult] = useState<{ result: GameResult; reason: string; reward: GameReward } | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [review, setReview] = useState<ReviewedMove[] | null>(null)
  const [reviewSel, setReviewSel] = useState<number | null>(null)
  const [confirmResign, setConfirmResign] = useState(false)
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

  function end(res: GameResult, reason: string) {
    if (finished.current) return
    finished.current = true
    clearSavedGame()
    const reward = finishChessGame(res, scenarioId)
    setResult({ result: res, reason, reward })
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
      if (!after.chess.isGameOver()) setWarning(hangingWarning(after.fens[after.fens.length - 1]))
    }, 450)
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen])

  const onMove = (from: Square, to: Square) => {
    try {
      const c = new Chess(fen)
      const m = c.move({ from, to, promotion: 'q' })
      sounds.click()
      setHint(null)
      setWarning(null)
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
  }

  const startReview = () => {
    setShowResult(false)
    addXp(5)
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
        : hint
          ? hint.stage === 1
            ? `Mueve la pieza de ${hint.from}.`
            : `Llévala a ${hint.to}.`
          : chess.inCheck() && playerToMove
            ? '¡Jaque! Protege a tu rey.'
            : sans.length === 0
              ? sc.description
              : 'Tu turno.'

  // ── Vista de revisión ──
  const selected = review?.find((r) => r.index === reviewSel) ?? null
  const reviewFen = selected ? fens[selected.index + 1] : fen
  const reviewLast = selected ? game.moves[selected.index] : last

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
          <div className="mb-4 flex items-center gap-3">
            <span className="text-4xl" aria-hidden>
              🦊
            </span>
            <AnimatePresence mode="wait">
              <motion.p
                key={review ? `r${reviewSel}` : kikoBubble}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                role="status"
                className={`flex-1 rounded-2xl border-2 px-4 py-2 font-extrabold ${
                  warning && !review ? 'border-[#FF9600] bg-[#FFF3E0] text-[#B35F00]' : 'border-[#E5E5E5] text-[#4B4B4B]'
                }`}
              >
                {review ? (selected ? selected.comment : 'Analizando la partida…') : kikoBubble}
              </motion.p>
            </AnimatePresence>
          </div>

          <GameBoard
            key={review ? 'review' : 'play'}
            fen={review ? reviewFen : fen}
            interactive={!review && !result && playerToMove && !thinking}
            lastMove={review ? reviewLast : last}
            hint={!review && hint && hint.fen === fen ? { from: hint.from, to: hint.stage === 2 ? hint.to : undefined } : null}
            mark={review ? (selected?.mark ?? null) : null}
            onMove={onMove}
          />

          {review ? (
            <div className="mt-5">
              <p className="mb-2 text-sm font-extrabold uppercase text-[#6B6B6B]">
                Tus jugadas {review.length < Math.ceil(game.sans.length / 2) && `· analizando ${review.length}/${Math.ceil(game.sans.length / 2)}`}
              </p>
              <div className="flex flex-wrap gap-2">
                {review.map((r) => (
                  <button
                    key={r.index}
                    onClick={() => setReviewSel(r.index)}
                    aria-pressed={reviewSel === r.index}
                    aria-label={`Jugada ${Math.floor(r.index / 2) + 1}: ${r.san}${r.mark ? `, ${MARK_LABEL[r.mark]}` : ''}`}
                    className={`rounded-xl border-2 px-2.5 py-1 font-mono text-sm font-extrabold ${
                      r.mark ? MARK_STYLE[r.mark] : 'border-[#E5E5E5] text-[#4B4B4B]'
                    } ${reviewSel === r.index ? 'ring-2 ring-[#1CB0F6] ring-offset-1' : ''}`}
                  >
                    {Math.floor(r.index / 2) + 1}. {r.san}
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
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#FFF5D6] px-3 py-1.5 font-extrabold text-[#A07800]">
                <Zap size={18} fill="currentColor" /> +{result.reward.xp} XP
              </span>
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
                Revisar la partida (+5 XP)
              </Button3D>
              <Button3D onClick={() => onRestart(scenarioId)}>Jugar otra vez</Button3D>
              <Button3D variant="secondary" onClick={onExit}>
                Salir
              </Button3D>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={confirmResign} onClose={() => setConfirmResign(false)}>
        <div className="text-center">
          <p className="text-6xl">🏳️</p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#4B4B4B]">¿Te rindes?</h2>
          <p className="mt-2 font-bold text-[#6B6B6B]">Cuenta como derrota, pero igual ganas XP por jugar.</p>
          <div className="mt-6 grid gap-3">
            <Button3D onClick={() => setConfirmResign(false)}>Seguir jugando</Button3D>
            <Button3D
              variant="secondary"
              onClick={() => {
                setConfirmResign(false)
                end('loss', 'Te rendiste. ¡La próxima será!')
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

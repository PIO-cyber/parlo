import { Chess, type Move, type Square } from 'chess.js'

// Motor sencillo de Kiko: material + posición, búsqueda alfa-beta con capturas al final.
// Los niveles 1 a 5 cambian la profundidad y el azar, para que suba poco a poco y sin saltos.

export const VALUE: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 }
const MATE = 100_000

const centerBonus = (file: number, rank: number) => 3.5 - Math.max(Math.abs(file - 3.5), Math.abs(rank - 3.5))

// Tablas de posición (desde las blancas, fila 8 arriba): «Simplified Evaluation Function»
const PST: Record<string, number[]> = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
}

// Acceso al generador interno de chess.js (tablero 0x88): mucho más rápido que moves({ verbose })
// porque no calcula la notación de cada jugada. Solo se usa dentro de la búsqueda.
interface IMove {
  color: 'w' | 'b'
  from: number
  to: number
  piece: string
  captured?: string
  promotion?: string
}
interface Internal {
  _board: ({ type: string; color: 'w' | 'b' } | undefined)[]
  _turn: 'w' | 'b'
  _moves(o: { legal: boolean }): IMove[]
  _makeMove(m: IMove): void
  _undoMove(): unknown
  _isKingAttacked(c: 'w' | 'b'): boolean
}
const raw = (c: Chess) => c as unknown as Internal

/** Valoración desde el punto de vista de quien mueve (positiva = le va bien). */
function evaluate(c: Internal): number {
  let score = 0
  let kingPst = 0
  const material = { w: 0, b: 0 }
  const kings: Record<'w' | 'b', [number, number]> = { w: [4, 0], b: [4, 7] }
  const board = c._board
  for (let i = 0; i < 128; i++) {
    if (i & 0x88) continue
    const p = board[i]
    if (!p) continue
    const r = i >> 4
    const f = i & 15
    if (p.type === 'k') kings[p.color] = [f, 7 - r]
    else material[p.color] += VALUE[p.type]
    // la tabla se lee al revés para las negras
    const idx = p.color === 'w' ? r * 8 + f : (7 - r) * 8 + f
    if (p.type === 'k') kingPst += (p.color === 'w' ? 1 : -1) * PST.k[idx]
    else score += (p.color === 'w' ? 1 : -1) * (VALUE[p.type] + PST[p.type][idx])
  }
  // Medio juego: el rey se resguarda. Finales: sale al centro y el bando con ventaja
  // arrincona al rey rival y acerca el suyo
  if (material.w + material.b >= 2600) score += kingPst
  else {
    for (const col of ['w', 'b'] as const) {
      const other = col === 'w' ? 'b' : 'w'
      const sign = col === 'w' ? 1 : -1
      const [kf, kr] = kings[col]
      score += sign * centerBonus(kf, kr) * 12
      if (material[col] - material[other] >= 400) {
        const [of, or] = kings[other]
        const dist = Math.abs(kf - of) + Math.abs(kr - or)
        score += sign * ((3.5 - centerBonus(of, or)) * 40 + (14 - dist) * 8)
      }
    }
  }
  return c._turn === 'w' ? score : -score
}

/** Capturas y coronaciones primero (las más jugosas antes): acelera mucho la poda. */
function ordered<M extends { captured?: string; promotion?: string; piece: string }>(moves: M[]): M[] {
  const key = (m: M) => (m.captured ? VALUE[m.captured] * 10 - VALUE[m.piece] : 0) + (m.promotion ? 8000 + VALUE[m.promotion] : 0)
  return [...moves].sort((a, b) => key(b) - key(a))
}

/** Momento límite de la búsqueda en curso; al pasarlo se aborta con TIMEOUT. */
let deadline = Infinity
const TIMEOUT = Symbol('timeout')
let nodes = 0
const tick = () => {
  if ((++nodes & 63) === 0 && Date.now() > deadline) throw TIMEOUT
}

function quiesce(c: Internal, alpha: number, beta: number, depth: number): number {
  tick()
  const stand = evaluate(c)
  if (stand >= beta || depth === 0) return stand
  if (stand > alpha) alpha = stand
  for (const m of ordered(c._moves({ legal: true }).filter((m) => m.captured || m.promotion))) {
    c._makeMove(m)
    const s = -quiesce(c, -beta, -alpha, depth - 1)
    c._undoMove()
    if (s >= beta) return s
    if (s > alpha) alpha = s
  }
  return alpha
}

function negamax(c: Internal, depth: number, alpha: number, beta: number, ply: number): number {
  tick()
  const moves = c._moves({ legal: true })
  // Sin jugadas: mate (cuanto antes, mejor para quien lo da) o ahogado
  if (!moves.length) return c._isKingAttacked(c._turn) ? -MATE + ply : 0
  if (depth === 0) return quiesce(c, alpha, beta, 4)
  let best = -Infinity
  for (const m of ordered(moves)) {
    c._makeMove(m)
    const s = -negamax(c, depth - 1, -beta, -alpha, ply + 1)
    c._undoMove()
    if (s > best) best = s
    if (s > alpha) alpha = s
    if (alpha >= beta) break
  }
  return best
}

export interface ScoredMove {
  move: Move
  score: number
}

/** Todas las jugadas con su valoración (para quien mueve), de mejor a peor. */
const posKey = (fen: string) => fen.split(' ').slice(0, 4).join(' ')

/** `seen`: posiciones ya jugadas en la partida; volver a ellas se castiga (evita dar vueltas). */
export function scoreMoves(chess: Chess, depth: number, seen: string[] = []): ScoredMove[] {
  const out: ScoredMove[] = []
  const past = new Set(seen.map(posKey))
  const c = raw(chess)
  // Raíz con jugadas completas (con notación); dentro, el generador rápido
  for (const m of ordered(chess.moves({ verbose: true }))) {
    chess.move(m)
    let score = -negamax(c, depth - 1, -Infinity, Infinity, 1)
    if (past.has(posKey(chess.fen())) && score > 0) score -= 60
    out.push({ move: m, score })
    chess.undo()
  }
  return out.sort((a, b) => b.score - a.score)
}

/**
 * Busca cada vez más hondo (1, 2, 3…) hasta `maxDepth` o hasta agotar `timeMs`,
 * y devuelve el resultado de la última profundidad completa.
 */
export function search(fen: string, maxDepth: number, timeMs: number, seen: string[] = []): ScoredMove[] {
  const chess = new Chess(fen)
  let result: ScoredMove[] = []
  const start = Date.now()
  for (let d = 1; d <= maxDepth; d++) {
    deadline = d === 1 ? Infinity : start + timeMs // la profundidad 1 siempre termina
    try {
      result = scoreMoves(chess, d, seen)
    } catch (e) {
      if (e !== TIMEOUT) throw e
      break
    } finally {
      deadline = Infinity
    }
    if (Math.abs(result[0]?.score ?? 0) > MATE / 2) break // ya encontró un mate
  }
  return result
}

export function bestMove(fen: string, seen: string[] = []): Move | null {
  return search(fen, 4, 1500, seen)[0]?.move ?? null
}

export const KIKO_LEVELS = [
  { level: 1, name: 'Aprendiz', text: 'Mueve casi al azar, pero se come lo que le regalas' },
  { level: 2, name: 'Curioso', text: 'Mira una jugada por delante' },
  { level: 3, name: 'Listo', text: 'Piensa dos jugadas' },
  { level: 4, name: 'Astuto', text: 'Juega con Stockfish, con poca fuerza' },
  { level: 5, name: 'Maestro zorro', text: 'Stockfish con más fuerza: casi no se equivoca' },
]

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]

/** La jugada que elige Kiko en su nivel. */
export function kikoMove(fen: string, level: number, seen: string[] = []): Move | null {
  const chess = new Chess(fen)
  const moves = chess.moves({ verbose: true })
  if (!moves.length) return null
  if (level <= 1) {
    // Se come las piezas que quedan colgadas; si no, mueve al azar
    const free = moves.filter((m) => m.captured && (VALUE[m.captured] >= VALUE[m.piece] || !isDefended(chess, m.to, m.color)))
    if (free.length) return free.sort((a, b) => VALUE[b.captured!] - VALUE[a.captured!])[0]
    const mate = moves.find((m) => m.san.endsWith('#'))
    return mate ?? pick(moves)
  }
  const depth = [0, 0, 1, 2, 3, 4][level]
  const time = [0, 0, 400, 900, 1500, 2500][level]
  const noise = [0, 0, 90, 35, 12, 0][level]
  const scored = search(fen, depth, time, seen).map((s) => ({ ...s, score: s.score + (Math.random() * 2 - 1) * noise }))
  return scored.sort((a, b) => b.score - a.score)[0].move
}

function isDefended(chess: Chess, sq: Square, attacker: 'w' | 'b'): boolean {
  return chess.isAttacked(sq, attacker === 'w' ? 'b' : 'w')
}

const NAMES: Record<string, string> = { q: 'tu dama', r: 'tu torre', b: 'tu alfil', n: 'tu caballo' }

/** Pieza blanca valiosa atacada y sin defensa, para que Kiko avise. */
export function hangingWarning(fen: string): string | null {
  const chess = new Chess(fen)
  let worst: { type: string; v: number } | null = null
  for (const row of chess.board())
    for (const p of row) {
      if (!p || p.color !== 'w' || p.type === 'k' || p.type === 'p') continue
      const attackers = chess.attackers(p.square, 'b')
      if (!attackers.length) continue
      // En peligro: sin defensa, o atacada por una pieza que vale menos
      const cheaper = attackers.some((a) => VALUE[chess.get(a)!.type] < VALUE[p.type] && chess.get(a)!.type !== 'k')
      if ((cheaper || !chess.isAttacked(p.square, 'w')) && (!worst || VALUE[p.type] > worst.v)) {
        worst = { type: p.type, v: VALUE[p.type] }
      }
    }
  return worst ? `¡Cuidado, ${NAMES[worst.type]} está en peligro!` : null
}

// ── Revisión de la partida ──────────────────────────────────────────────────
export type MoveMark = 'good' | 'missed' | 'mistake' | null

export interface ReviewedMove {
  /** Índice de la jugada en el historial */
  index: number
  san: string
  fenBefore: string
  mark: MoveMark
  best: string
  comment: string
}

const REVIEW_DEPTH = 2

/** Pérdida (en centipeones) de la jugada respecto a la mejor posible. */
const lossCache = new Map<string, { loss: number; best: string }>()
function lossOf(fenBefore: string, san: string): { loss: number; best: string } {
  const k = `${fenBefore}|${san}`
  const hit = lossCache.get(k)
  if (hit) return hit
  const scored = search(fenBefore, REVIEW_DEPTH, 700)
  const best = scored[0]
  const played = scored.find((s) => s.move.san === san) ?? best
  const out = { loss: Math.max(0, best.score - played.score), best: best.move.san }
  lossCache.set(k, out)
  return out
}

/**
 * Marca las jugadas del jugador (blancas): verde si es de las mejores, rojo si pierde mucho,
 * amarillo si Kiko se equivocó justo antes y no se aprovechó.
 */
export function reviewMove(fens: string[], sans: string[], i: number): ReviewedMove {
  const { loss, best } = lossOf(fens[i], sans[i])
  const kikoLoss = i > 0 ? lossOf(fens[i - 1], sans[i - 1]).loss : 0
  return judgeMove(i, sans[i], fens[i], loss, best, kikoLoss)
}

/** Marca y comentario a partir de la pérdida de la jugada y la del error previo de Kiko. */
export function judgeMove(i: number, san: string, fenBefore: string, loss: number, best: string, kikoLoss: number): ReviewedMove {
  const kikoBlunder = kikoLoss >= 200
  let mark: MoveMark = null
  let comment = 'Jugada correcta.'
  if (loss >= 250) {
    mark = 'mistake'
    comment = `Esto te cuesta bastante. Mejor era ${sanEs(best)}.`
  } else if (kikoBlunder && loss >= 120) {
    mark = 'missed'
    comment = `¡Me equivoqué y no lo aprovechaste! Con ${sanEs(best)} ganabas ventaja.`
  } else if (loss <= 30) {
    mark = 'good'
    comment = san.endsWith('#') ? '¡Jaque mate! Perfecto.' : kikoBlunder ? '¡Bien visto! Castigaste mi error.' : '¡Buena jugada! Es de las mejores.'
  } else if (loss >= 120) {
    comment = `Imprecisa: ${sanEs(best)} era algo mejor.`
  }
  return { index: i, san, fenBefore, mark, best, comment }
}

const ES_PIECE: Record<string, string> = { K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C' }
/** Notación en español para mostrar: R rey, D dama, T torre, A alfil, C caballo (las columnas van en minúscula, así que no se confunden). */
export function sanEs(san: string): string {
  return san.replace(/[KQRBN]/g, (c) => ES_PIECE[c])
}

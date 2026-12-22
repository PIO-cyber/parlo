// Stockfish 19 (versión ligera, un solo hilo) en un Web Worker, hablando UCI.
// Licencia GPLv3: ver public/stockfish/Copying.txt. Si no carga, devolvemos null
// y el llamador usa el motor propio de Kiko.
import { Chess } from 'chess.js'

const URL_SF = `${import.meta.env.BASE_URL}stockfish/stockfish-19-lite-single.js`

export interface SfResult {
  /** Jugada en formato UCI (e2e4, e7e8q) o null si no hay jugadas */
  best: string | null
  /** Evaluación desde el punto de vista del bando que mueve, en centipeones */
  score: number
}

let worker: Worker | null = null
let ready: Promise<boolean> | null = null
let broken = false
let queue: Promise<unknown> = Promise.resolve()
let listener: ((line: string) => void) | null = null
/** Resultados de análisis fijos (por profundidad): la revisión pide la misma posición varias veces */
const cache = new Map<string, SfResult>()

function start(): Promise<boolean> {
  if (broken) return Promise.resolve(false)
  if (ready) return ready
  ready = new Promise<boolean>((resolve) => {
    try {
      worker = new Worker(URL_SF)
    } catch {
      broken = true
      return resolve(false)
    }
    const timer = setTimeout(() => fail(), 15000)
    const fail = () => {
      clearTimeout(timer)
      broken = true
      worker?.terminate()
      worker = null
      resolve(false)
    }
    worker.onerror = fail
    worker.onmessage = (e: MessageEvent<string>) => {
      const line = String(e.data)
      if (line === 'uciok') worker!.postMessage('isready')
      else if (line === 'readyok' && timer) {
        clearTimeout(timer)
        worker!.onmessage = (ev: MessageEvent<string>) => listener?.(String(ev.data))
        resolve(true)
      }
    }
    worker.postMessage('uci')
  })
  return ready
}

/** Analiza una posición. `skill` 0–20 (20 = máxima fuerza). */
function analyse(fen: string, opts: { skill?: number; movetime?: number; depth?: number }): Promise<SfResult | null> {
  const key = opts.depth ? `${opts.depth}|${fen}` : ''
  const hit = key && cache.get(key)
  if (hit) return Promise.resolve(hit)
  const job = queue.then(async () => {
    if (!(await start()) || !worker) return null
    return new Promise<SfResult | null>((resolve) => {
      let score = 0
      // Si no contesta a tiempo, lo damos por roto: así una respuesta tardía no se mezcla con otra jugada
      const guard = setTimeout(() => {
        listener = null
        broken = true
        worker?.terminate()
        worker = null
        resolve(null)
      }, (opts.movetime ?? 3000) + 8000)
      listener = (line) => {
        const m = line.match(/score (cp|mate) (-?\d+)/)
        if (m) {
          const n = Number(m[2])
          score = m[1] === 'cp' ? n : n > 0 ? 10000 - n * 10 : -10000 - n * 10
        }
        if (line.startsWith('bestmove')) {
          clearTimeout(guard)
          listener = null
          const mv = line.split(' ')[1]
          const res = { best: mv && mv !== '(none)' ? mv : null, score }
          if (key) cache.set(key, res)
          resolve(res)
        }
      }
      const w = worker!
      w.postMessage('ucinewgame')
      w.postMessage(`setoption name Skill Level value ${opts.skill ?? 20}`)
      w.postMessage(`position fen ${fen}`)
      w.postMessage(opts.depth ? `go depth ${opts.depth}` : `go movetime ${opts.movetime ?? 1000}`)
    })
  })
  queue = job.catch(() => null)
  return job
}

export interface LiteMove {
  from: string
  to: string
  san: string
}

const toLite = (fen: string, uci: string | null): LiteMove | null => {
  if (!uci) return null
  try {
    const m = new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' })
    return { from: m.from, to: m.to, san: m.san }
  } catch {
    return null
  }
}

/** Nivel de Kiko 4 y 5: Stockfish con la fuerza limitada. */
export async function sfKiko(fen: string, level: number): Promise<LiteMove | null | undefined> {
  const r = await analyse(fen, level >= 5 ? { skill: 10, movetime: 900 } : { skill: 4, movetime: 500 })
  return r ? toLite(fen, r.best) : undefined
}

/** La mejor jugada, para las pistas. */
export async function sfHint(fen: string): Promise<LiteMove | null | undefined> {
  const r = await analyse(fen, { depth: 12 })
  return r ? toLite(fen, r.best) : undefined
}

/**
 * Cuánto empeora una jugada respecto a la mejor (en centipeones) y cuál era la mejor.
 * undefined si Stockfish no está disponible.
 */
export async function sfLoss(fen: string, san: string): Promise<{ loss: number; best: string } | undefined> {
  const before = await analyse(fen, { depth: 11 })
  if (!before) return undefined
  const c = new Chess(fen)
  c.move(san)
  const after = c.isCheckmate() ? { best: null, score: -10000 } : c.isDraw() ? { best: null, score: 0 } : await analyse(c.fen(), { depth: 10 })
  if (!after) return undefined
  const best = toLite(fen, before.best)?.san ?? san
  return { loss: Math.max(0, before.score - -after.score), best }
}

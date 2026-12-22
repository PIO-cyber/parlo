import { judgeMove, type ReviewedMove } from './chessAi'
import { sfHint, sfKiko, sfLoss } from './stockfish'
import type { EngineRequest } from './chessWorker'

export interface LiteMove {
  from: string
  to: string
  san: string
}

type Body = EngineRequest extends infer R ? (R extends { id: number } ? Omit<R, 'id'> : never) : never

let worker: Worker | null = null
let nextId = 1
const pending = new Map<number, (v: unknown) => void>()

function getWorker() {
  if (!worker) {
    worker = new Worker(new URL('./chessWorker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = (e: MessageEvent<{ id: number; result: unknown }>) => {
      pending.get(e.data.id)?.(e.data.result)
      pending.delete(e.data.id)
    }
  }
  return worker
}

function ask<T>(body: Body): Promise<T> {
  const id = nextId++
  return new Promise((resolve) => {
    pending.set(id, resolve as (v: unknown) => void)
    getWorker().postMessage({ ...body, id })
  })
}

/** Cliente del motor. Niveles 4–5, pistas y revisión usan Stockfish; si no carga, el motor propio. */
export const engine = {
  async kiko(fen: string, level: number, seen: string[]) {
    if (level >= 4) {
      const m = await sfKiko(fen, level)
      if (m !== undefined) return m
    }
    return ask<LiteMove | null>({ type: 'kiko', fen, level, seen })
  },
  async hint(fen: string, seen: string[]) {
    const m = await sfHint(fen)
    return m !== undefined ? m : ask<LiteMove | null>({ type: 'hint', fen, seen })
  },
  async review(fens: string[], sans: string[], index: number) {
    const mine = await sfLoss(fens[index], sans[index])
    const kiko = index > 0 && mine ? await sfLoss(fens[index - 1], sans[index - 1]) : { loss: 0 }
    if (mine && kiko) return judgeMove(index, sans[index], fens[index], mine.loss, mine.best, kiko.loss)
    return ask<ReviewedMove>({ type: 'review', fens, sans, index })
  },
}

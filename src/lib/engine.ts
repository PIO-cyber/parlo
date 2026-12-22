import type { ReviewedMove } from './chessAi'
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

/** Cliente del motor (Web Worker): todas las llamadas son asíncronas. */
export const engine = {
  kiko: (fen: string, level: number, seen: string[]) => ask<LiteMove | null>({ type: 'kiko', fen, level, seen }),
  hint: (fen: string, seen: string[]) => ask<LiteMove | null>({ type: 'hint', fen, seen }),
  review: (fens: string[], sans: string[], index: number) => ask<ReviewedMove>({ type: 'review', fens, sans, index }),
}

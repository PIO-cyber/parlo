// Motor de Kiko en segundo plano: la pantalla no se congela mientras piensa.
import { bestMove, kikoMove, reviewMove } from './chessAi'

export type EngineRequest =
  | { id: number; type: 'kiko'; fen: string; level: number; seen: string[] }
  | { id: number; type: 'hint'; fen: string; seen: string[] }
  | { id: number; type: 'review'; fens: string[]; sans: string[]; index: number }

const lite = (m: { from: string; to: string; san: string } | null) => (m ? { from: m.from, to: m.to, san: m.san } : null)

self.onmessage = (e: MessageEvent<EngineRequest>) => {
  const r = e.data
  let result: unknown
  if (r.type === 'kiko') result = lite(kikoMove(r.fen, r.level, r.seen))
  else if (r.type === 'hint') result = lite(bestMove(r.fen, r.seen))
  else result = reviewMove(r.fens, r.sans, r.index)
  self.postMessage({ id: r.id, result })
}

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
      if (g.startFen.split(' ').length < 4) return null
      return g
    }
  } catch {
    /* partida dañada: se ignora */
  }
  return null
}
export const saveGame = (g: SavedGame) => localStorage.setItem(SAVE_KEY, JSON.stringify(g))
export const clearSavedGame = () => localStorage.removeItem(SAVE_KEY)

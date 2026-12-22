import type { LevelId } from '../types'

export interface ChessScenario {
  id: string
  /** Unidad del curso a la que pertenece (null = partida libre) */
  level: LevelId | null
  emoji: string
  title: string
  description: string
  /** FEN completo; juegas siempre con blancas */
  fen: string
  /** mate: gana dando jaque mate · promote: gana al coronar un peón */
  goal: 'mate' | 'promote'
}

export const SCENARIOS: ChessScenario[] = [
  {
    id: 'promote', level: 'beginner', emoji: '👑', title: 'Corona tu peón',
    description: 'Rey y peón contra rey: lleva el peón hasta la última fila.',
    fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', goal: 'promote',
  },
  {
    id: 'rook-mate', level: 'beginner', emoji: '🏰', title: 'Rey y torre contra rey',
    description: 'Empuja al rey negro hacia el borde y dale mate con la torre.',
    fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', goal: 'mate',
  },
  {
    id: 'queen-mate', level: 'intermediate', emoji: '👸', title: 'Rey y dama contra rey',
    description: 'La dama es fuerte, pero cuidado con el ahogado.',
    fen: '4k3/8/8/8/8/8/8/3QK3 w - - 0 1', goal: 'mate',
  },
  {
    id: 'two-rooks', level: 'intermediate', emoji: '🪜', title: 'La escalera de torres',
    description: 'Con dos torres, ve cerrando filas hasta el mate.',
    fen: '4k3/8/8/8/8/8/8/R3K2R w - - 0 1', goal: 'mate',
  },
  {
    id: 'queen-odds', level: 'advanced', emoji: '⚔️', title: 'Partida con ventaja',
    description: 'Partida entera, pero Kiko empieza sin dama. ¡Aprovéchalo!',
    fen: 'rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', goal: 'mate',
  },
  {
    id: 'full', level: null, emoji: '♟️', title: 'Partida completa',
    description: 'Desde el principio y sin ventajas. Se abre al ganar una mini partida.',
    fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', goal: 'mate',
  },
]

export const scenario = (id: string) => SCENARIOS.find((s) => s.id === id)

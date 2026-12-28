export type CourseId = 'de' | 'en' | 'code' | 'chess'
export type LevelId = 'beginner' | 'intermediate' | 'advanced'

interface ExerciseBase {
  /** Identificador estable (lo asigna unit() en data/course.ts) */
  id?: string
  /** Explicación breve que se muestra al fallar */
  why?: string
}

export type Exercise = ExerciseBase &
  (
  | {
      kind: 'choice'
      prompt: string
      /** Texto o código que acompaña la pregunta */
      display?: string
      code?: boolean
      /** Texto que se puede escuchar con el botón de altavoz */
      speak?: string
      /** Escuchar y elegir: no se muestra el texto, solo el audio */
      listen?: boolean
      /** Otras formas válidas de la respuesta, para los ejercicios de escribir (p. ej. «Danke schön») */
      alt?: string[]
      options: string[]
      answer: string
    }
  | {
      kind: 'write'
      prompt: string
      display?: string
      /** Respuestas aceptadas (se comparan sin mayúsculas, tildes ni signos) */
      answers: string[]
      /** Dictado: se escucha este texto (sin verlo) y hay que escribirlo */
      speak?: string
    }
  | {
      kind: 'order'
      prompt: string
      display: string
      code?: boolean
      answer: string[]
      distractors: string[]
    }
  | {
      kind: 'board'
      prompt: string
      /** Colocación de piezas en notación FEN (solo el primer campo) */
      fen: string
      /** square: tocar una casilla · move: mover una pieza (origen + destino, p. ej. «g1f3») */
      mode: 'square' | 'move'
      /** Respuestas válidas: casillas («e4») o jugadas («e2e4») */
      answer: string[]
    }
  | {
      kind: 'match'
      prompt: string
      /** Parejas [palabra, significado] */
      pairs: [string, string][]
    }
  | {
      kind: 'voice'
      prompt: string
      emoji: string
      concept: string
      answers: string[]
      hint: string
    }
  )

export interface Lesson {
  id: string
  title: string
  emoji: string
  exercises: Exercise[]
}

export interface Unit {
  level: LevelId
  /** Etapa del curso: 1 Fundamentos (por defecto), 2 Avanzado o 3 Experto */
  stage?: 1 | 2 | 3
  title: string
  subtitle: string
  color: string
  shadow: string
  lessons: Lesson[]
}

export interface Course {
  id: CourseId
  name: string
  flag: string
  /** Idioma de las respuestas habladas en las lecciones */
  speechLang: string
  /** Texto de la instrucción en tarjetas de voz */
  voiceInstruction: string
  /** Descripción corta para la bienvenida */
  info: string
  /** Pregunta de nivel en la bienvenida */
  levelQuestion: string
  /** Solo se subrayan con pista las palabras entre «» (cursos de idiomas) */
  hintsQuotedOnly: boolean
  /** Texto bajo el título de la lista de pistas */
  hintListLabel: string
  /** Presentación de la videollamada */
  callIntro: string
  callPlaceholder: string
  /** Instrucciones de idioma para el LLM de la videollamada */
  llmStyle: string
  units: Unit[]
}

export type Slot = 'helmet' | 'shirt' | 'accessory' | 'background'

import type { PuzzleTile } from '../data/outfits'

export interface OutfitPiece {
  id: string
  slot: Slot
  name: string
  emoji: string
}

export interface Outfit {
  id: string
  name: string
  emoji: string
  description: string
  pieces: OutfitPiece[]
}

export interface Progress {
  course: CourseId
  xp: number
  gems: number
  /** Fuerza: batería de 0 a 20 (más con un plan) */
  hearts: number
  /** Versión de `hearts`: 2 = fuerza 0-20; 1 = fuerza 0-100; sin él eran 5 vidas */
  fuerzaV?: number
  /** Plan de fuerza ('' sin plan) y hasta cuándo dura */
  planTier: string
  planUntil: number
  /** Copia para mostrar del plan pagado (la verdad está en el servidor; no da beneficios) */
  paidTier: string
  paidUntil: number
  heartsUpdatedAt: number
  streak: number
  lastActiveDay: string | null
  /** Racha perdida que se puede recuperar con el evento */
  lostStreak: number
  repair: { active: boolean; progress: number }
  completed: Record<string, true>
  pieces: string[]
  equippedOutfit: string | null
  /** Ya pasó por la bienvenida (curso, nivel y meta) */
  onboarded: boolean
  /** Meta diaria en XP */
  dailyGoal: number
  /** XP ganada hoy */
  today: { day: string; xp: number }
  /** Hora del recordatorio diario ("HH:MM") o null */
  reminder: string | null
  reminderSentDay: string | null
  /** Ids de ejercicios fallados, para el repaso */
  mistakes: string[]
  /** Protectores de racha guardados */
  freezes: number
  /** Protectores gastados automáticamente al volver (para avisar) */
  freezeNotice: number
  bestStreak: number
  /** Contadores totales para los logros */
  stats: Stats
  /** Contadores del día para los desafíos */
  daily: DailyStats
  /** Ids de logros desbloqueados */
  achievements: string[]
  /** Ya vio el globo de Kiko que explica las pistas */
  hintTipSeen: boolean
  /** Nivel de Kiko en ajedrez (1–5) y racha de resultados: +2 sube, −2 baja */
  kiko: { level: number; streak: number }
  /** Nivel de Kiko en cada mini partida (cada una se adapta por su cuenta) */
  kikoBy?: Record<string, { level: number; streak: number }>
  /** Ids de mini partidas ya ganadas */
  chessWon: string[]
  /** Doble XP activo hasta esta hora (ms) */
  boostUntil?: number
  /** Anuncios de Kiko vistos hoy (fuerza gratis) */
  adsWatched?: { day: string; n: number }
  /** Día en que se abrió el cofre de la meta diaria */
  chestDay?: string
  /** Historias ya terminadas */
  storiesDone?: string[]
  /** XP ganada cada día ("AAAA-MM-DD" → XP), últimos 60 días */
  history?: Record<string, number>
}

export type GameResult = 'win' | 'loss' | 'draw'

export interface GameReward {
  xp: number
  gems: number
  piece: PuzzleTile | null
  /** Cambio de nivel de Kiko: +1, −1 o 0 */
  levelChange: number
  level: number
}

export interface Stats {
  lessons: number
  perfect: number
  reviews: number
  calls: number
  freezesUsed: number
  challenges: number
  games: number
  wins: number
}

export interface DailyStats {
  day: string
  lessons: number
  perfect: number
  reviews: number
  calls: number
  games: number
  wins: number
  /** Ids de desafíos ya cobrados hoy */
  claimed: string[]
}

export interface LessonReward {
  /** Lección repetida: solo XP de práctica */
  practice: boolean
  xp: number
  gems: number
  piece: PuzzleTile | null
  outfit: Outfit | null
  streak: number
  streakIncreased: boolean
  repairProgress: number | null
  repairCompleted: boolean
  restoredStreak: number
}

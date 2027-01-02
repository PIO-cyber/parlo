import type { Outfit, OutfitPiece } from '../types'

export const SEASON = {
  name: 'Evento de Minas 2027',
  short: 'Minas ⛏️',
  /** Fin del evento (hora local): dura todo enero de 2027 */
  endsAt: '2027-01-31T23:59:59',
}

/** Días que quedan de temporada (0 si ya terminó). */
export const seasonDaysLeft = (now = new Date()) =>
  Math.max(0, Math.ceil((new Date(SEASON.endsAt).getTime() - now.getTime()) / 86_400_000))

export const OUTFITS: Outfit[] = [
  {
    // Premio del Evento de Minas 2027: va primero para ser el rompecabezas que toca durante el evento
    id: 'miner',
    name: 'Traje de Minero',
    emoji: '⛏️',
    description: 'Excava hasta encontrar las palabras más brillantes.',
    pieces: [
      { id: 'miner-helmet', slot: 'helmet', name: 'Casco con linterna', emoji: '⛑️' },
      { id: 'miner-shirt', slot: 'shirt', name: 'Peto de minero', emoji: '🦺' },
      { id: 'miner-accessory', slot: 'accessory', name: 'Pico', emoji: '⛏️' },
      { id: 'miner-background', slot: 'background', name: 'Mina de gemas', emoji: '💎' },
    ],
  },
  {
    id: 'explorer',
    name: 'Traje de Explorador',
    emoji: '🧭',
    description: 'Para aventuras en la selva del vocabulario.',
    pieces: [
      { id: 'explorer-helmet', slot: 'helmet', name: 'Salacot', emoji: '👒' },
      { id: 'explorer-shirt', slot: 'shirt', name: 'Camisa safari', emoji: '👕' },
      { id: 'explorer-accessory', slot: 'accessory', name: 'Prismáticos', emoji: '🔭' },
      { id: 'explorer-background', slot: 'background', name: 'Selva tropical', emoji: '🌴' },
    ],
  },
  {
    id: 'astronaut',
    name: 'Traje de Astronauta',
    emoji: '🚀',
    description: 'Lleva tu aprendizaje a otra órbita.',
    pieces: [
      { id: 'astronaut-helmet', slot: 'helmet', name: 'Casco espacial', emoji: '👨‍🚀' },
      { id: 'astronaut-shirt', slot: 'shirt', name: 'Traje presurizado', emoji: '🧑‍🚀' },
      { id: 'astronaut-accessory', slot: 'accessory', name: 'Planeta mascota', emoji: '🪐' },
      { id: 'astronaut-background', slot: 'background', name: 'Galaxia', emoji: '🌌' },
    ],
  },
  {
    id: 'pirate',
    name: 'Traje de Pirata',
    emoji: '🏴‍☠️',
    description: 'Navega por los siete mares del vocabulario.',
    pieces: [
      { id: 'pirate-helmet', slot: 'helmet', name: 'Sombrero pirata', emoji: '🎩' },
      { id: 'pirate-shirt', slot: 'shirt', name: 'Camisa de rayas', emoji: '👕' },
      { id: 'pirate-accessory', slot: 'accessory', name: 'Loro', emoji: '🦜' },
      { id: 'pirate-background', slot: 'background', name: 'Mar del Caribe', emoji: '🏝️' },
    ],
  },
  {
    id: 'wizard',
    name: 'Traje de Mago',
    emoji: '🧙',
    description: 'Cada palabra nueva es un hechizo.',
    pieces: [
      { id: 'wizard-helmet', slot: 'helmet', name: 'Sombrero de mago', emoji: '🎩' },
      { id: 'wizard-shirt', slot: 'shirt', name: 'Túnica estrellada', emoji: '✨' },
      { id: 'wizard-accessory', slot: 'accessory', name: 'Varita mágica', emoji: '🪄' },
      { id: 'wizard-background', slot: 'background', name: 'Torre de noche', emoji: '🌙' },
    ],
  },
  {
    id: 'hero',
    name: 'Traje de Superhéroe',
    emoji: '🦸',
    description: 'Tu superpoder: no romper nunca la racha.',
    pieces: [
      { id: 'hero-helmet', slot: 'helmet', name: 'Antifaz', emoji: '🎭' },
      { id: 'hero-shirt', slot: 'shirt', name: 'Traje de héroe', emoji: '👕' },
      { id: 'hero-accessory', slot: 'accessory', name: 'Capa roja', emoji: '🧣' },
      { id: 'hero-background', slot: 'background', name: 'Ciudad de noche', emoji: '🏙️' },
    ],
  },
  {
    id: 'chef',
    name: 'Traje de Chef',
    emoji: '👨‍🍳',
    description: 'Cocina frases deliciosas.',
    pieces: [
      { id: 'chef-helmet', slot: 'helmet', name: 'Gorro de chef', emoji: '👨‍🍳' },
      { id: 'chef-shirt', slot: 'shirt', name: 'Chaquetilla', emoji: '👕' },
      { id: 'chef-accessory', slot: 'accessory', name: 'Pañuelo rojo', emoji: '🧣' },
      { id: 'chef-background', slot: 'background', name: 'Cocina', emoji: '🍳' },
    ],
  },
  {
    id: 'knight',
    name: 'Traje de Caballero',
    emoji: '🛡️',
    description: 'Defiende tu racha como un castillo.',
    pieces: [
      { id: 'knight-helmet', slot: 'helmet', name: 'Yelmo', emoji: '⛑️' },
      { id: 'knight-shirt', slot: 'shirt', name: 'Armadura', emoji: '🛡️' },
      { id: 'knight-accessory', slot: 'accessory', name: 'Escudo', emoji: '🛡️' },
      { id: 'knight-background', slot: 'background', name: 'Castillo', emoji: '🏰' },
    ],
  },
  {
    id: 'detective',
    name: 'Traje de Detective',
    emoji: '🔍',
    description: 'Resuelve el misterio de cada lección.',
    pieces: [
      { id: 'detective-helmet', slot: 'helmet', name: 'Gorra de detective', emoji: '🧢' },
      { id: 'detective-shirt', slot: 'shirt', name: 'Gabardina', emoji: '🧥' },
      { id: 'detective-accessory', slot: 'accessory', name: 'Lupa', emoji: '🔍' },
      { id: 'detective-background', slot: 'background', name: 'Biblioteca', emoji: '📚' },
    ],
  },
]

export const ALL_PIECES: OutfitPiece[] = OUTFITS.flatMap((o) => o.pieces)

export const outfitOfPiece = (pieceId: string) => OUTFITS.find((o) => o.pieces.some((p) => p.id === pieceId)) ?? null

export const isOutfitComplete = (outfit: Outfit, owned: string[]) => outfit.pieces.every((p) => owned.includes(p.id))

// ── Rompecabezas: cada traje se consigue juntando 9 piezas (3×3) ──
/** Rareza de cada cuadro: el color del cofre en que también puede salir */
export type TileRarity = 'poco' | 'raro' | 'epico' | 'legendario'
/** Posición de cada rareza en el tablero (de izquierda a derecha y de arriba abajo) */
const TILE_LAYOUT: TileRarity[] = ['raro', 'poco', 'raro', 'poco', 'legendario', 'poco', 'epico', 'raro', 'poco']
export const TILES_PER_OUTFIT = TILE_LAYOUT.length
const RARITY_RANK: Record<TileRarity, number> = { poco: 0, raro: 1, epico: 2, legendario: 3 }

/** Una pieza del rompecabezas de un traje */
export interface PuzzleTile {
  id: string
  outfitId: string
  /** Casilla del tablero, de 0 a 8 */
  index: number
  rarity: TileRarity
  name: string
  emoji: string
}

export const tilesOf = (o: Outfit): PuzzleTile[] =>
  TILE_LAYOUT.map((rarity, index) => ({
    id: `${o.id}-tile${index + 1}`,
    outfitId: o.id,
    index,
    rarity,
    name: `Pieza ${index + 1} de ${TILES_PER_OUTFIT} · ${o.name}`,
    emoji: o.emoji,
  }))
export const ALL_TILES: PuzzleTile[] = OUTFITS.flatMap(tilesOf)
export const tileById = (id: string) => ALL_TILES.find((t) => t.id === id) ?? null
export const ownedTiles = (o: Outfit, owned: string[]) => tilesOf(o).filter((t) => owned.includes(t.id))
/** Traje cuyo rompecabezas se está armando: el primero que aún no está completo */
export const currentPuzzle = (owned: string[]) => OUTFITS.find((o) => !isOutfitComplete(o, owned)) ?? null

/**
 * Siguiente pieza que se gana. Con rareza (cofres), la primera de esa rareza que falte en el traje actual.
 * Sin rareza (lecciones, partidas, tienda), la que falte de menor rareza, así el traje siempre se termina.
 */
export function nextTile(owned: string[], rarity?: TileRarity): PuzzleTile | null {
  const o = currentPuzzle(owned)
  if (!o) return null
  const free = tilesOf(o).filter((t) => !owned.includes(t.id))
  if (rarity) return free.find((t) => t.rarity === rarity) ?? null
  return [...free].sort((a, b) => RARITY_RANK[a.rarity] - RARITY_RANK[b.rarity] || a.index - b.index)[0] ?? null
}

/** Añade una pieza; con las 9 del rompecabezas se consigue el traje entero (sus 4 prendas) */
export function addTile(owned: string[], tile: PuzzleTile): string[] {
  if (owned.includes(tile.id)) return owned
  const next = [...owned, tile.id]
  const o = OUTFITS.find((x) => x.id === tile.outfitId)
  if (o && ownedTiles(o, next).length === TILES_PER_OUTFIT) return [...new Set([...next, ...o.pieces.map((p) => p.id)])]
  return next
}

/** Todas las piezas y prendas (para el plan Diamante) */
export const EVERYTHING = [...ALL_PIECES.map((p) => p.id), ...ALL_TILES.map((t) => t.id)]

/**
 * Progreso guardado antes del rompecabezas: cada prenda que ya tenías cuenta como piezas
 * (1 prenda → 2, 2 → 5, 3 → 7, las 4 → las 9).
 */
export function migrateToTiles(owned: string[]): string[] {
  let out = owned
  for (const o of OUTFITS) {
    if (ownedTiles(o, out).length > 0) continue
    const k = o.pieces.filter((p) => out.includes(p.id)).length
    if (!k) continue
    const n = k === o.pieces.length ? TILES_PER_OUTFIT : Math.round((k * TILES_PER_OUTFIT) / o.pieces.length)
    const order = [...tilesOf(o)].sort((a, b) => RARITY_RANK[a.rarity] - RARITY_RANK[b.rarity] || a.index - b.index)
    out = [...out, ...order.slice(0, n).map((t) => t.id)]
  }
  return out
}

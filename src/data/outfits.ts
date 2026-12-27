import type { Outfit, OutfitPiece } from '../types'

export const SEASON = {
  name: 'Temporada de Invierno 2026: Expediciones',
  short: 'Expediciones ❄️',
  /** Fin de la temporada (hora local) */
  endsAt: '2027-01-31T23:59:59',
}

/** Días que quedan de temporada (0 si ya terminó). */
export const seasonDaysLeft = (now = new Date()) =>
  Math.max(0, Math.ceil((new Date(SEASON.endsAt).getTime() - now.getTime()) / 86_400_000))

export const OUTFITS: Outfit[] = [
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

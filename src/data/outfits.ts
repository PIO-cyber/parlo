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
]

export const ALL_PIECES: OutfitPiece[] = OUTFITS.flatMap((o) => o.pieces)

export const outfitOfPiece = (pieceId: string) => OUTFITS.find((o) => o.pieces.some((p) => p.id === pieceId)) ?? null

export const isOutfitComplete = (outfit: Outfit, owned: string[]) => outfit.pieces.every((p) => owned.includes(p.id))

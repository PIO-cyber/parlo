import { motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { Eye } from 'lucide-react'
import { useState } from 'react'
import { currentPuzzle, isOutfitComplete, OUTFITS, ownedTiles, SEASON, TILES_PER_OUTFIT } from '../../data/outfits'
import { useProgress } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'
import { ProgressBar } from '../ui/ProgressBar'
import { Avatar, slotsForOutfit, type AvatarSlots } from './Avatar'
import { Shop } from './Shop'
import { PuzzleBoard } from './PuzzleBoard'

export function Wardrobe() {
  const { progress, equipOutfit } = useProgress()
  const [preview, setPreview] = useState<string | null>(null)

  const complete0 = (o: (typeof OUTFITS)[number]) => isOutfitComplete(o, progress.pieces)
  const puzzle = currentPuzzle(progress.pieces)
  const puzzleDone = puzzle ? ownedTiles(puzzle, progress.pieces).length : 0
  const previewOutfit = OUTFITS.find((o) => o.id === preview)
  // «Probar» y «Ver traje» muestran el traje completo, aunque aún no lo tengas
  const slots: AvatarSlots = previewOutfit ? slotsForOutfit(previewOutfit.id) : slotsForOutfit(progress.equippedOutfit)

  return (
    <div>
      <Shop />
      <div className="mb-6 rounded-3xl border-2 border-[#E5E5E5] p-5 text-center">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#CE82FF]">{SEASON.name}</p>
        <motion.div key={JSON.stringify(slots)} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="my-4 flex justify-center">
          <Avatar size={200} slots={slots} />
        </motion.div>
        <p className="font-extrabold text-[#4B4B4B]">
          {previewOutfit
            ? `Probando: ${previewOutfit.name}`
            : progress.equippedOutfit
              ? `Llevas: ${OUTFITS.find((o) => o.id === progress.equippedOutfit)?.name}`
              : 'Kiko con su ropa de siempre'}
        </p>
      </div>

      {/* Rompecabezas del traje que estás armando */}
      {puzzle ? (
        <div className="mb-6 flex flex-col items-center rounded-3xl border-2 border-[#E5E5E5] p-5 text-center">
          <PuzzleBoard outfit={puzzle} owned={progress.pieces} size={252} />
          <div className="mt-4 flex w-full max-w-xs items-center gap-3">
            <div className="flex-1">
              <ProgressBar value={puzzleDone / TILES_PER_OUTFIT} color="#1CB0F6" height={14} />
            </div>
            <span className="font-extrabold text-[#6B6B6B]">
              {puzzleDone}/{TILES_PER_OUTFIT}
            </span>
          </div>
          <h2 className="mt-3 text-xl font-extrabold text-[#4B4B4B]">
            ¡Completa este rompecabezas y consigue el <span className="text-[#1CB0F6]">{puzzle.name}</span>!
          </h2>
          <p className="mt-1 text-sm font-bold text-[#6B6B6B]">
            Ganas 1 pieza cada 2 o 3 lecciones nuevas. Los cofres verde, azul, morado y amarillo pueden traer la pieza de su color.
          </p>
          <div className="mt-3 w-full max-w-xs">
            <Button3D variant="blue" full size="sm" onClick={() => setPreview((p) => (p === puzzle.id ? null : puzzle.id))}>
              {preview === puzzle.id ? 'Dejar de mirar' : 'Ver traje'}
            </Button3D>
          </div>
        </div>
      ) : (
        <p className="mb-6 rounded-3xl bg-[#F8EEFF] p-4 text-center font-extrabold text-[#A568CC]">🎉 ¡Completaste todos los rompecabezas de la temporada!</p>
      )}

      <div className="grid gap-4">
        {OUTFITS.map((outfit) => {
          const owned = complete0(outfit) ? TILES_PER_OUTFIT : ownedTiles(outfit, progress.pieces).length
          const complete = isOutfitComplete(outfit, progress.pieces)
          const equipped = progress.equippedOutfit === outfit.id
          return (
            <div key={outfit.id} className="rounded-3xl border-2 border-b-4 border-[#E5E5E5] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-[#4B4B4B]">
                    <Sticker e={outfit.emoji} size={24} /> {outfit.name}
                  </h3>
                  <p className="text-sm font-bold text-[#6B6B6B]">{outfit.description}</p>
                </div>
                <button
                  onMouseEnter={() => setPreview(outfit.id)}
                  onMouseLeave={() => setPreview(null)}
                  onClick={() => setPreview((p) => (p === outfit.id ? null : outfit.id))}
                  className={`flex shrink-0 items-center gap-1 rounded-xl border-2 px-2 py-1 text-xs font-extrabold ${
                    preview === outfit.id ? 'border-[#CE82FF] text-[#A568CC]' : 'border-[#E5E5E5] text-[#6B6B6B]'
                  }`}
                >
                  <Eye size={14} /> Probar
                </button>
              </div>

              <div className="mt-4 flex justify-center">
                <PuzzleBoard outfit={outfit} owned={progress.pieces} size={150} peek={false} />
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1">
                  <ProgressBar value={owned / TILES_PER_OUTFIT} color="#CE82FF" height={12} />
                </div>
                <span className="text-sm font-extrabold text-[#A568CC]">
                  {owned}/{TILES_PER_OUTFIT}
                </span>
              </div>

              <div className="mt-4">
                {equipped ? (
                  <Button3D variant="secondary" full size="sm" onClick={() => equipOutfit(null)}>
                    Quitar traje
                  </Button3D>
                ) : (
                  <Button3D variant="purple" full size="sm" disabled={!complete} onClick={() => equipOutfit(outfit.id)}>
                    {complete ? 'Equipar traje' : `Faltan ${TILES_PER_OUTFIT - owned} piezas`}
                  </Button3D>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

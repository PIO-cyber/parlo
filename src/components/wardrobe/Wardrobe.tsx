import { motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { Eye, Lock } from 'lucide-react'
import { useState } from 'react'
import { isOutfitComplete, OUTFITS, SEASON } from '../../data/outfits'
import { useProgress } from '../../store/useProgress'
import type { Slot } from '../../types'
import { Button3D } from '../ui/Button3D'
import { ProgressBar } from '../ui/ProgressBar'
import { Avatar, slotsForOutfit, type AvatarSlots } from './Avatar'
import { Shop } from './Shop'

const SLOT_LABEL: Record<Slot, string> = {
  helmet: 'Casco',
  shirt: 'Camiseta',
  accessory: 'Accesorio',
  background: 'Fondo',
}

export function Wardrobe() {
  const { progress, equipOutfit } = useProgress()
  const [preview, setPreview] = useState<string | null>(null)

  const totalPieces = OUTFITS.reduce((n, o) => n + o.pieces.length, 0)
  const previewOutfit = OUTFITS.find((o) => o.id === preview)
  const slots: AvatarSlots = previewOutfit
    ? Object.fromEntries(previewOutfit.pieces.filter((p) => progress.pieces.includes(p.id)).map((p) => [p.slot, previewOutfit.id]))
    : slotsForOutfit(progress.equippedOutfit)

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
        <p className="mt-1 text-sm font-bold text-[#6B6B6B]">
          Piezas de temporada: {progress.pieces.length}/{totalPieces} · ganas 1 cada 2 o 3 lecciones nuevas
        </p>
      </div>

      <div className="grid gap-4">
        {OUTFITS.map((outfit) => {
          const owned = outfit.pieces.filter((p) => progress.pieces.includes(p.id)).length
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

              <div className="mt-4 grid grid-cols-4 gap-2">
                {outfit.pieces.map((piece) => {
                  const has = progress.pieces.includes(piece.id)
                  return (
                    <div
                      key={piece.id}
                      className={`flex flex-col items-center rounded-2xl border-2 p-2 text-center ${
                        has ? 'border-[#CE82FF] bg-[#F8EEFF]' : 'border-dashed border-[#E5E5E5] bg-[#F7F7F7]'
                      }`}
                    >
                      <span className="text-3xl">{has ? <Sticker e={piece.emoji} size={34} /> : <Lock className="m-1 text-[#6B6B6B]" aria-label="Bloqueada" />}</span>
                      <span className="mt-1 text-[11px] font-extrabold leading-tight text-[#6B6B6B]">{has ? piece.name : SLOT_LABEL[piece.slot]}</span>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1">
                  <ProgressBar value={owned / outfit.pieces.length} color="#CE82FF" height={12} />
                </div>
                <span className="text-sm font-extrabold text-[#A568CC]">
                  {owned}/{outfit.pieces.length}
                </span>
              </div>

              <div className="mt-4">
                {equipped ? (
                  <Button3D variant="secondary" full size="sm" onClick={() => equipOutfit(null)}>
                    Quitar traje
                  </Button3D>
                ) : (
                  <Button3D variant="purple" full size="sm" disabled={!complete} onClick={() => equipOutfit(outfit.id)}>
                    {complete ? 'Equipar traje' : `Faltan ${outfit.pieces.length - owned} piezas`}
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

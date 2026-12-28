import { AnimatePresence, motion } from 'framer-motion'
import type { Outfit } from '../../types'
import { ownedTiles, tilesOf, TILES_PER_OUTFIT } from '../../data/outfits'
import { CHEST_INFO } from '../../store/useProgress'
import { Avatar, slotsForOutfit } from './Avatar'

/** Huella de zorro: el dibujo de los cuadros tapados */
function Paw({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <g fill="#FFFFFF">
        <ellipse cx="20" cy="27" rx="9" ry="7.5" />
        <ellipse cx="9" cy="17" rx="4" ry="5" transform="rotate(-18 9 17)" />
        <ellipse cx="16" cy="10" rx="3.8" ry="5" />
        <ellipse cx="24" cy="10" rx="3.8" ry="5" />
        <ellipse cx="31" cy="17" rx="4" ry="5" transform="rotate(18 31 17)" />
      </g>
    </svg>
  )
}

/**
 * Rompecabezas de 3×3 de un traje. Debajo está Kiko con el traje completo; cada pieza ganada destapa su cuadro.
 * Los cuadros tapados tienen el color del cofre en que pueden salir. `fresh` es la pieza recién ganada (se destapa con animación).
 */
export function PuzzleBoard({ outfit, owned, size = 270, fresh, peek = true }: { outfit: Outfit; owned: string[]; size?: number; fresh?: string | null; peek?: boolean }) {
  const tiles = tilesOf(outfit)
  const have = new Set(ownedTiles(outfit, owned).map((t) => t.id))
  const cell = size / 3
  const pad = Math.round(size * 0.04)
  return (
    <div className="flex flex-col items-center" style={{ width: size + pad * 2 }}>
      {peek && (
        // Kiko se asoma por arriba del tablero
        <div className="relative z-0 -mb-8 overflow-hidden" style={{ height: size * 0.36 }} aria-hidden>
          <Avatar size={size * 0.5} slots={{}} pose="wave" />
        </div>
      )}
      <div
        className="relative z-10 rounded-3xl border-b-[6px] border-[#A9D4DC] bg-[#CDEAF0]"
        style={{ padding: pad }}
        role="img"
        aria-label={`Rompecabezas del ${outfit.name}: ${have.size} de ${TILES_PER_OUTFIT} piezas`}
      >
        <div className="relative overflow-hidden rounded-2xl bg-white" style={{ width: size, height: size }}>
          {/* La imagen del premio: Kiko con el traje completo */}
          <div className="absolute" style={{ left: -size * 0.225, top: -size * 0.2, width: size * 1.45, height: size * 1.45 }}>
            <Avatar size={size * 1.45} slots={slotsForOutfit(outfit.id)} pose="cheer" />
          </div>
          {/* Cuadros tapados */}
          {tiles.map((t) => {
            const info = CHEST_INFO[t.rarity]
            const x = (t.index % 3) * cell
            const y = Math.floor(t.index / 3) * cell
            const covered = !have.has(t.id)
            return (
              <AnimatePresence key={t.id}>
                {covered || t.id === fresh ? (
                  <motion.div
                    className="absolute flex items-center justify-center"
                    style={{ left: x, top: y, width: cell, height: cell, padding: 3 }}
                    initial={false}
                    animate={covered ? { opacity: 1, rotateY: 0, scale: 1 } : { opacity: 0, rotateY: 90, scale: 0.6 }}
                    transition={covered ? { duration: 0 } : { delay: 0.6, duration: 0.7, ease: 'easeIn' }}
                  >
                    <div
                      className="flex h-full w-full items-center justify-center rounded-xl border-b-4"
                      style={{ background: info.color, borderColor: info.dark }}
                    >
                      <Paw size={cell * 0.42} />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            )
          })}
          {/* Líneas finas entre los cuadros destapados */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
            {tiles.map((t) => (
              <div key={t.id} className="border border-white/70" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

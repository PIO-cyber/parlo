import confetti from 'canvas-confetti'
import { PlansCard } from '../ui/PlansCard'
import { motion } from 'framer-motion'
import { Sticker, StickerText } from '../ui/Sticker'
import { useEffect, useState } from 'react'
import { sounds } from '../../lib/sounds'
import {
  BOOST_COST,
  BOOST_MS,
  boostActive,
  dayKey,
  FREEZE_COST,
  MAX_FREEZES,
  maxFuerza,
  planOf,
  nextPiece,
  PIECE_COST,
  REFILL_COST,
  useProgress,
  xpToday, priceOf } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'

/** Tienda: en qué gastar las gemas, y el cofre de la meta diaria. */
export function Shop() {
  const { progress, buyFreeze, buyBoost, buyPiece, refillHearts, claimChest } = useProgress()
  const [note, setNote] = useState<string | null>(null)
  const [, tick] = useState(0)

  // Cuenta atrás del doble XP
  const boosting = boostActive(progress)
  useEffect(() => {
    if (!boosting) return
    const t = setInterval(() => tick((n) => n + 1), 1000)
    return () => clearInterval(t)
  }, [boosting])
  const left = Math.max(0, (progress.boostUntil ?? 0) - Date.now())
  const mmss = `${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, '0')}`

  const goalMet = xpToday(progress) >= progress.dailyGoal
  const chestOpen = progress.chestDay === dayKey()
  const piece = nextPiece(progress.pieces)

  const done = (text: string) => {
    sounds.correct()
    void confetti({ particleCount: 60, spread: 70, origin: { y: 0.4 }, colors: ['#1CB0F6', '#FFC800', '#CE82FF', '#58CC02'] })
    setNote(text)
  }

  const items = [
    {
      emoji: '🛡️',
      name: 'Protector de racha',
      info: `Salva tu racha si un día no practicas (${progress.freezes}/${MAX_FREEZES}).`,
      cost: priceOf(progress, FREEZE_COST),
      off: progress.freezes >= MAX_FREEZES ? 'Tienes el máximo' : null,
      buy: () => buyFreeze() && done('🛡️ ¡Protector guardado!'),
    },
    {
      emoji: '⚡',
      name: 'Doble XP',
      info: `Todo lo que ganes vale el doble durante ${BOOST_MS / 60000} minutos.`,
      cost: priceOf(progress, BOOST_COST),
      off: boosting ? `Activo · ${mmss}` : null,
      buy: () => buyBoost() && done('⚡ ¡Doble XP activado por 15 minutos!'),
    },
    {
      emoji: '🔋',
      name: 'Recargar fuerza',
      info: `La batería vuelve a ${maxFuerza(progress)} de fuerza al momento.`,
      cost: priceOf(progress, REFILL_COST),
      off: planOf(progress)?.unlimited ? 'Fuerza ilimitada' : progress.hearts >= maxFuerza(progress) ? 'Fuerza llena' : null,
      buy: () => refillHearts(true) && done('🔋 ¡Fuerza al 100!'),
    },
    {
      emoji: piece?.emoji ?? '👕',
      name: 'Pieza de traje',
      info: piece ? `Consigue «${piece.name}» para el Armario sin esperar.` : 'Ya tienes todas las piezas.',
      cost: priceOf(progress, PIECE_COST),
      off: piece ? null : 'Completo',
      buy: () => {
        const name = buyPiece()
        if (name) done(`🎁 ¡Conseguiste ${name}!`)
      },
    },
  ]

  return (
    <div className="mb-6">
      {/* Cofre de la meta diaria */}
      <div className="mb-4 flex items-center gap-4 rounded-3xl border-2 border-[#FFC800] bg-[#FFF8DB] p-4">
        <motion.span
          className="inline-block"
          animate={goalMet && !chestOpen ? { rotate: [0, -8, 8, -8, 0] } : {}}
          transition={{ repeat: Infinity, repeatDelay: 1.5, duration: 0.6 }}
          aria-hidden
        >
          <Sticker e={chestOpen ? '🪙' : '🎁'} size={52} />
        </motion.span>
        <div className="flex-1">
          <p className="font-extrabold text-[#4B4B4B]">Cofre del día</p>
          <p className="text-sm font-bold text-[#6B6B6B]">
            {chestOpen
              ? 'Ya lo abriste hoy. ¡Vuelve mañana!'
              : goalMet
                ? '¡Cumpliste tu meta! Ábrelo.'
                : `Cumple tu meta diaria para abrirlo (${xpToday(progress)}/${progress.dailyGoal} XP).`}
          </p>
        </div>
        <Button3D
          variant="gold"
          size="sm"
          disabled={!goalMet || chestOpen}
          onClick={() => {
            const g = claimChest()
            if (g) done(`🎁 ¡El cofre tenía ${g} 💎!`)
          }}
        >
          Abrir
        </Button3D>
      </div>

      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-[#4B4B4B]"><StickerText text="🛒 Tienda" size={26} /></h2>
        <span className="font-extrabold text-[#1CB0F6]"><Sticker e="💎" size={18} /> {progress.gems}</span>
      </div>
      {note && (
        <motion.p key={note} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} role="status" className="mb-3 rounded-2xl bg-[#D7FFB8] px-4 py-2 text-center font-extrabold text-[#58A700]">
          <StickerText text={note} />
        </motion.p>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((it, i) => (
          <motion.div key={it.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 8) * 0.05, type: 'spring', stiffness: 260, damping: 22 }} whileHover={{ scale: 1.02 }} className="flex items-center gap-3 rounded-2xl border-2 border-[#E5E5E5] p-3">
            <span className="text-4xl" aria-hidden>
              <Sticker e={it.emoji} size={40} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-[#4B4B4B]">{it.name}</p>
              <p className="text-xs font-bold text-[#6B6B6B]">{it.info}</p>
            </div>
            <Button3D variant="blue" size="sm" disabled={!!it.off || progress.gems < it.cost} onClick={it.buy}>
              {it.off ?? <StickerText text={`${it.cost} 💎`} size={18} />}
            </Button3D>
          </motion.div>
        ))}
      </div>
      <p className="mt-2 text-center text-xs font-bold text-[#6B6B6B]">Ganas gemas con lecciones nuevas, desafíos, partidas y el cofre del día.</p>
      <h2 className="mb-3 mt-6 text-xl font-extrabold text-[#4B4B4B]">
        <StickerText text="⚡ Planes de fuerza" size={26} />
      </h2>
      <PlansCard withMoney />
    </div>
  )
}

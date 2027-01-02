import confetti from 'canvas-confetti'
import { Sticker } from '../ui/Sticker'
import { motion } from 'framer-motion'
import { Flame, Gem, Target, Zap } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { isOutfitComplete, ownedTiles, SEASON, TILES_PER_OUTFIT } from '../../data/outfits'
import { PuzzleBoard } from '../wardrobe/PuzzleBoard'
import { sounds } from '../../lib/sounds'
import { boostActive, CHEST_EVERY, chestDue, nextPiece, pieceDue, REPAIR_TARGET, useProgress } from '../../store/useProgress'
import type { LessonReward } from '../../types'
import { Zavi } from '../zavi/Zavi'
import { Teo, TeoSays, teoLose, teoWin } from '../teo/Teo'
import { ChestOpener } from './ChestOpener'
import { Avatar, slotsForOutfit } from '../wardrobe/Avatar'
import { Button3D } from '../ui/Button3D'
import { ProgressBar } from '../ui/ProgressBar'

interface Props {
  reward: LessonReward
  accuracy: number
  onContinue: () => void
}

function Stat({ label, value, color, icon }: { label: string; value: string; color: string; icon: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2" style={{ borderColor: color, backgroundColor: color }}>
      <p className="py-1 text-center text-xs font-extrabold uppercase text-white">{label}</p>
      <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-3 text-xl font-extrabold" style={{ color }}>
        {icon}
        {value}
      </div>
    </div>
  )
}

export function LessonSummary({ reward, accuracy, onContinue }: Props) {
  const { progress } = useProgress()
  // Con doble XP la lección vale el doble
  const xp = boostActive(progress) ? reward.xp * 2 : reward.xp
  // Cuántas lecciones nuevas faltan para la siguiente pieza
  const done = Object.keys(progress.completed).length
  let lessonsToPiece = 1
  while (!pieceDue(done + lessonsToPiece)) lessonsToPiece++

  const played = useRef(false)
  const [chestOpened, setChestOpened] = useState(false)
  // Se decide una vez al abrir el resumen (la lección ya cuenta como hecha)
  const [hasChest] = useState(() => !reward.practice && chestDue(done))

  useEffect(() => {
    if (!played.current) sounds.fanfare()
    played.current = true
    const end = Date.now() + 1600
    const colors = ['#58CC02', '#1CB0F6', '#FFC800', '#FF4B4B', '#CE82FF']
    const frame = () => {
      confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors })
      confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 }, colors })
    frame()
    const t = reward.piece ? window.setTimeout(() => sounds.piece(), 900) : undefined
    return () => {
      window.clearTimeout(t)
      confetti.reset() // que no siga cayendo confeti sobre el mapa
    }
  }, [reward.piece])

  const outfit = reward.outfit
  const owned = outfit ? ownedTiles(outfit, progress.pieces).length : 0
  const outfitDone = outfit ? isOutfitComplete(outfit, progress.pieces) : false
  const previewSlots = outfitDone && outfit ? slotsForOutfit(outfit.id) : slotsForOutfit(progress.equippedOutfit)

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col items-center px-4 py-8 text-center">
      <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', damping: 10 }}>
        <div className="flex items-end">
          <Avatar size={150} slots={previewSlots} pose={accuracy >= 60 ? 'cheer' : 'idle'} />
          <Zavi size={70} outfit={progress.equippedOutfit} pose={accuracy >= 60 ? 'happy' : 'idle'} className="-ml-6" />
          <Teo size={88} outfit={progress.equippedOutfit} pose={accuracy >= 60 ? 'happy' : 'sad'} className="-ml-4" />
        </div>
      </motion.div>
      <h1 className="mt-4 text-3xl font-extrabold text-[#FFC800]">{reward.practice ? '¡Buena práctica!' : '¡Lección completada!'}</h1>
      <TeoSays className="mt-3" size={44} outfit={progress.equippedOutfit} text={accuracy >= 60 ? teoWin(xp + accuracy) : teoLose(xp + accuracy)} />
      {reward.practice && (
        <p className="mt-2 rounded-xl bg-[#FFF5D6] px-3 py-1.5 font-extrabold text-[#A07800]">Práctica: +{xp} XP</p>
      )}

      <div className="mt-6 grid w-full grid-cols-3 gap-3">
        <Stat label="XP total" value={`+${xp}${xp !== reward.xp ? ' ⚡' : ''}`} color="#FFC800" icon={<Zap size={20} fill="currentColor" />} />
        <Stat label="Precisión" value={`${accuracy}%`} color="#58CC02" icon={<Target size={20} />} />
        <Stat label="Gemas" value={`+${reward.gems}`} color="#1CB0F6" icon={<Gem size={20} />} />
      </div>

      {reward.streakIncreased && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFF3E0] p-3 font-extrabold text-[#FF9600]"
        >
          <Flame fill="currentColor" /> ¡Racha de {reward.streak} {reward.streak === 1 ? 'día' : 'días'}!
        </motion.div>
      )}

      {reward.repairProgress !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-4 w-full rounded-2xl bg-gradient-to-r from-[#FF9600] to-[#CE82FF] p-4 text-white"
        >
          {reward.repairCompleted ? (
            <p className="text-lg font-extrabold">
              <Sticker e="🎉" size={20} /> ¡Racha rescatada! Recuperaste {reward.restoredStreak} {reward.restoredStreak === 1 ? 'día' : 'días'} → ahora llevas {reward.streak}.
            </p>
          ) : (
            <>
              <p className="font-extrabold">🚑 Rescate de racha: {reward.repairProgress}/{REPAIR_TARGET}</p>
              <p className="text-sm font-bold opacity-90">¡Sigue así! Te quedan {REPAIR_TARGET - reward.repairProgress} lecciones seguidas.</p>
            </>
          )}
        </motion.div>
      )}

      {reward.piece && outfit && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: 'spring' }}
          className="mt-4 w-full rounded-2xl border-2 border-[#E5E5E5] p-4"
        >
          <p className="text-center text-xs font-extrabold uppercase text-[#6B6B6B]">{SEASON.short} · ¡nueva pieza de rompecabezas!</p>
          <div className="mt-3 flex justify-center">
            <PuzzleBoard outfit={outfit} owned={progress.pieces} size={180} fresh={reward.piece.id} peek={false} />
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex-1">
              <ProgressBar value={owned / TILES_PER_OUTFIT} color="#1CB0F6" height={12} />
            </div>
            <span className="text-sm font-extrabold text-[#6B6B6B]">
              {owned}/{TILES_PER_OUTFIT}
            </span>
          </div>
          <p className="mt-1 text-center text-sm font-bold text-[#6B6B6B]">
            <Sticker e={outfit.emoji} size={18} /> {outfit.name}
          </p>
          {outfitDone && <p className="mt-2 font-extrabold text-[#A568CC]">✨ ¡Traje completo! Equípalo en el Armario.</p>}
        </motion.div>
      )}
      {!reward.piece && !reward.practice && (
        <p className="mt-4 font-bold text-[#6B6B6B]">
          {nextPiece(progress.pieces)
            ? `Próxima pieza de traje en ${lessonsToPiece} ${lessonsToPiece === 1 ? 'lección' : 'lecciones'} nuevas.`
            : 'Ya tienes todas las piezas de traje: ¡ganaste gemas extra!'}
        </p>
      )}

      {/* Cofre: cada 2 lecciones nuevas; hay que abrirlo antes de seguir */}
      {hasChest && <ChestOpener onOpened={() => setChestOpened(true)} />}
      {!reward.practice && !hasChest && (
        <p className="mt-4 font-bold text-[#6B6B6B]">🎁 Próximo cofre en {CHEST_EVERY - (done % CHEST_EVERY)} {CHEST_EVERY - (done % CHEST_EVERY) === 1 ? 'lección nueva' : 'lecciones nuevas'}.</p>
      )}

      <div className="mt-8 w-full">
        <Button3D full onClick={onContinue} autoFocus disabled={hasChest && !chestOpened}>
          {hasChest && !chestOpened ? 'Abre el cofre para seguir' : 'Continuar'}
        </Button3D>
      </div>
    </div>
  )
}

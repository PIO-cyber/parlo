import { motion } from 'framer-motion'
import { Sticker, StickerText } from '../ui/Sticker'
import { Check, Gem, Lock, Shield } from 'lucide-react'
import { ACHIEVEMENTS, ALL_DONE_ID, challengesFor } from '../../data/achievements'
import { sounds } from '../../lib/sounds'
import { ALL_CHALLENGES_GEMS, dailyOf, FREEZE_COST, MAX_FREEZES, useProgress, xpToday, priceOf } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'
import { ProgressBar } from '../ui/ProgressBar'
import { useAccount } from '../../store/useAccount'
import { AccountCard } from '../account/AccountCard'
import { BackupCard } from './BackupCard'
import { StatsCard } from './StatsCard'

function SectionTitle({ children, aside }: { children: string; aside?: string }) {
  return (
    <div className="mt-8 mb-3 flex items-baseline justify-between first:mt-0">
      <h2 className="text-xl font-extrabold text-[#4B4B4B]">{children}</h2>
      {aside && <span className="text-sm font-bold text-[#6B6B6B]">{aside}</span>}
    </div>
  )
}

/** Pestaña de desafíos diarios, protectores de racha y logros. */
export function GoalsScreen() {
  const { progress, claimChallenge, buyFreeze } = useProgress()
  const { enabled } = useAccount()
  const daily = dailyOf(progress)
  const todayXp = xpToday(progress)
  const challenges = challengesFor(daily.day)
  const allClaimed = challenges.every((c) => daily.claimed.includes(c.id))
  const bonusClaimed = daily.claimed.includes(ALL_DONE_ID)
  const unlocked = ACHIEVEMENTS.filter((a) => progress.achievements.includes(a.id)).length

  const hoursLeft = (() => {
    const end = new Date()
    end.setHours(24, 0, 0, 0)
    return Math.max(1, Math.ceil((end.getTime() - Date.now()) / 3_600_000))
  })()

  return (
    <div>
      <StatsCard />
      {/* ── Desafíos diarios ── */}
      <SectionTitle aside={`Se renuevan en ${hoursLeft} h`}>Desafíos de hoy</SectionTitle>
      <div className="grid gap-3">
        {challenges.map((c, ci) => {
          const value = Math.min(c.target, c.value({ ...progress, daily }, todayXp))
          const done = value >= c.target
          const claimed = daily.claimed.includes(c.id)
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (ci % 8) * 0.05, type: 'spring', stiffness: 260, damping: 22 }} className="flex items-center gap-3 rounded-2xl border-2 border-[#E5E5E5] p-3">
              <span className="text-3xl" aria-hidden>
                <Sticker e={c.emoji} size={34} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold text-[#4B4B4B]">{c.title}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <ProgressBar value={value / c.target} color={done ? '#58CC02' : '#FFC800'} height={12} />
                  <span className="shrink-0 text-xs font-extrabold text-[#6B6B6B]">
                    {value}/{c.target}
                  </span>
                </div>
              </div>
              {claimed ? (
                <span className="flex items-center gap-1 text-sm font-extrabold text-[#58CC02]">
                  <Check size={18} strokeWidth={3} /> Hecho
                </span>
              ) : (
                <Button3D
                  size="sm"
                  variant={done ? 'gold' : 'secondary'}
                  disabled={!done}
                  onClick={() => {
                    sounds.correct()
                    claimChallenge(c.id)
                  }}
                  className="flex shrink-0 items-center gap-1 px-3"
                  aria-label={`Cobrar ${c.gems} gemas`}
                >
                  +{c.gems} <Gem size={14} />
                </Button3D>
              )}
            </motion.div>
          )
        })}

        <div
          className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${
            allClaimed && !bonusClaimed ? 'border-[#FFC800] bg-[#FFF5D6]' : 'border-dashed border-[#E5E5E5]'
          }`}
        >
          <span className="text-3xl" aria-hidden>
            <Sticker e="🎁" size={34} />
          </span>
          <div className="flex-1">
            <p className="font-extrabold text-[#4B4B4B]">Cofre del día</p>
            <p className="text-sm font-bold text-[#6B6B6B]">
              Completa los 3 desafíos: +{ALL_CHALLENGES_GEMS} <Sticker e="💎" size={18} /> y un protector de racha <Sticker e="🧊" size={18} />
            </p>
          </div>
          {bonusClaimed ? (
            <Check size={22} strokeWidth={3} className="text-[#58CC02]" aria-label="Cobrado" />
          ) : (
            <Button3D size="sm" variant="gold" disabled={!allClaimed} onClick={() => claimChallenge(ALL_DONE_ID)}>
              Abrir
            </Button3D>
          )}
        </div>
      </div>

      {/* ── Protectores de racha ── */}
      <SectionTitle>Protectores de racha</SectionTitle>
      <div className="rounded-2xl border-2 border-[#84D8FF] bg-[#F0FAFF] p-4">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            {Array.from({ length: MAX_FREEZES }).map((_, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ scale: i < progress.freezes ? 1 : 0.9 }}
                className={`flex h-14 w-12 items-center justify-center rounded-xl border-b-4 ${
                  i < progress.freezes ? 'border-[#1899D6] bg-[#1CB0F6] text-white' : 'border-[#CFCFCF] bg-[#E5E5E5] text-[#8A8A8A]'
                }`}
              >
                <Shield size={26} fill={i < progress.freezes ? 'white' : 'none'} fillOpacity={0.3} strokeWidth={2.5} />
              </motion.div>
            ))}
          </div>
          <p className="flex-1 text-sm font-bold text-[#4B4B4B]">
            Si un día no practicas, un protector se gasta solo y tu racha de{' '}
            <span className="font-extrabold text-[#FF9600]"><Sticker e="🔥" size={18} /> {progress.streak}</span> sigue viva. Puedes guardar hasta {MAX_FREEZES}.
          </p>
        </div>
        <Button3D
          variant="blue"
          full
          className="mt-4"
          disabled={progress.freezes >= MAX_FREEZES || progress.gems < priceOf(progress, FREEZE_COST)}
          onClick={buyFreeze}
        >
          {progress.freezes >= MAX_FREEZES ? 'Tienes el máximo' : <StickerText text={`Comprar por ${priceOf(progress, FREEZE_COST)} 💎 (tienes ${progress.gems})`} size={18} />}
        </Button3D>
      </div>

      {/* ── Logros ── */}
      <SectionTitle aside={`${unlocked}/${ACHIEVEMENTS.length}`}>Logros</SectionTitle>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a, ai) => {
          const has = progress.achievements.includes(a.id)
          const [v, t] = a.progress(progress)
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (ai % 8) * 0.05, type: 'spring', stiffness: 260, damping: 22 }}
              className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${has ? 'border-[#FFC800] bg-[#FFFBEA]' : 'border-[#E5E5E5]'}`}
            >
              <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl ${has ? 'bg-[#FFC800]' : 'bg-[#F0F0F0] grayscale'}`}>
                <span aria-hidden><Sticker e={a.emoji} size={34} /></span>
                {!has && <Lock size={14} className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white p-0.5 text-[#6B6B6B]" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold text-[#4B4B4B]">{a.title}</p>
                <p className="text-xs font-bold text-[#6B6B6B]">{a.description}</p>
                {!has && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <ProgressBar value={v / t} color="#FFC800" height={8} />
                    <span className="shrink-0 text-[11px] font-extrabold text-[#6B6B6B]">
                      {Math.min(v, t)}/{t}
                    </span>
                  </div>
                )}
              </div>
              <span className={`shrink-0 text-xs font-extrabold ${has ? 'text-[#A07800]' : 'text-[#6B6B6B]'}`}>
                {has ? '✓' : <StickerText text={`+${a.gems} 💎`} size={16} />}
              </span>
            </motion.div>
          )
        })}
      </div>

      {enabled && (
        <>
          <SectionTitle>Tu cuenta</SectionTitle>
          <AccountCard />
        </>
      )}
      <SectionTitle>Respaldo del progreso</SectionTitle>
      <BackupCard />
    </div>
  )
}

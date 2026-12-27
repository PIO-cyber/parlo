import { ChevronRight } from 'lucide-react'
import { Sticker } from '../ui/Sticker'
import { TIERS, timeToWeekEnd, useLeague } from '../../store/useLeague'

/** Aviso en el mapa: liga, puesto y cierre de la semana (solo si ya juegas en la liga). */
export function LeagueBanner({ onOpen }: { onOpen: () => void }) {
  const { profile, board } = useLeague()
  if (!profile) return null
  const tier = TIERS[profile.tier]
  const idx = board?.findIndex((r) => r.is_me) ?? -1
  return (
    <button
      onClick={onOpen}
      className="mb-4 flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left"
      style={{ borderColor: tier.color, backgroundColor: tier.light }}
    >
      <span className="text-3xl" aria-hidden>
        <Sticker e={tier.emoji} size={36} />
      </span>
      <span className="flex-1">
        <span className="block font-extrabold" style={{ color: tier.color }}>
          Liga {tier.name}
          {idx >= 0 && ` · puesto #${idx + 1}`}
        </span>
        <span className="block text-sm font-bold text-[#6B6B6B]">
          {idx >= 0 ? `${board![idx].xp} XP esta semana` : 'Gana XP para entrar en la tabla'} · cierra en {timeToWeekEnd()}
        </span>
      </span>
      <ChevronRight className="text-[#6B6B6B]" />
    </button>
  )
}

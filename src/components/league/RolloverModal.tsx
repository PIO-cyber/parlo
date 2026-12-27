import { TIERS, useLeague } from '../../store/useLeague'
import { Sticker } from '../ui/Sticker'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'

/** Resultado de la semana anterior (se muestra en cualquier pestaña) */
export function RolloverModal() {
  const { rollover, dismissRollover } = useLeague()
  return (
    <>
      {/* Resultado de la semana anterior */}
      <Modal open={!!rollover} onClose={dismissRollover}>
        {rollover && (
          <div className="text-center">
            <p className="text-6xl"><Sticker e={TIERS[rollover.new_tier].emoji} size={72} /></p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#4B4B4B]">
              {rollover.new_tier > rollover.old_tier
                ? `¡Subiste a la liga ${TIERS[rollover.new_tier].name}!`
                : rollover.new_tier < rollover.old_tier
                  ? `Bajaste a la liga ${TIERS[rollover.new_tier].name}`
                  : `Sigues en la liga ${TIERS[rollover.new_tier].name}`}
            </h2>
            <p className="mt-1 font-bold text-[#6B6B6B]">
              La semana pasada quedaste en el puesto {rollover.position} de {rollover.players}.
            </p>
            {!!rollover.gems && <p className="mt-3 text-xl font-extrabold text-[#1CB0F6]">+{rollover.gems} 💎</p>}
            <Button3D full className="mt-5" onClick={dismissRollover}>
              ¡A por esta semana!
            </Button3D>
          </div>
        )}
      </Modal>
    </>
  )
}

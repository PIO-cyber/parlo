import { useState } from 'react'
import { motion } from 'framer-motion'
import { sounds } from '../../lib/sounds'
import { HEART_REGEN_MS, MAX_HEARTS, PLAN_DAYS, PLAN_DISCOUNT, PLANS, planOf, type PlanTier, useProgress, verifiedServerPlan } from '../../store/useProgress'
import { formatCop, PAID_DAYS, PAID_PRICES_COP, paymentsAvailable, startCheckout } from '../../lib/payments'
import { useAccount } from '../../store/useAccount'
import { Button3D } from './Button3D'

const STYLE: Record<PlanTier, { bg: string; border: string; text: string; emoji: string }> = {
  plata: { bg: '#F4F6F8', border: '#B8C1CC', text: '#5B6B7C', emoji: '🥈' },
  oro: { bg: '#FFF7DB', border: '#FFC800', text: '#A07800', emoji: '🥇' },
  diamante: { bg: '#E6F6FF', border: '#1CB0F6', text: '#1679A8', emoji: '💎' },
}

/** Qué incluye cada plan, dicho tal cual */
function perks(tier: PlanTier): string[] {
  const p = PLANS[tier]
  const min = p.regenMs / 60000
  const list: string[] = []
  if (p.unlimited) list.push('Fuerza ilimitada: ningún ejercicio gasta')
  else {
    list.push(`Batería de ${p.max} (en vez de ${MAX_HEARTS})`)
    list.push(`Se recarga +1 cada ${min} min: llena en ${Math.round((p.max * p.regenMs) / 3600000 * 10) / 10} h (sin plan: +1 cada ${HEART_REGEN_MS / 60000} min)`)
  }
  if (PLAN_DISCOUNT[tier]) list.push(`${PLAN_DISCOUNT[tier] * 100} % de descuento en la tienda y al recargar`)
  if (p.allOutfits) list.push('Todos los trajes completos, para siempre')
  return list
}

/** Los tres planes de fuerza: con gemas y, en la tienda (withMoney), también con dinero */
export function PlansCard({ onBought, withMoney = false }: { onBought?: () => void; withMoney?: boolean }) {
  const { progress, buyPlan } = useProgress()
  const { user } = useAccount()
  const [msg, setMsg] = useState<string | null>(null)
  const [paying, setPaying] = useState<PlanTier | null>(null)
  const paid = verifiedServerPlan()
  const money = withMoney && paymentsAvailable
  const active = planOf(progress)
  const daysLeft = active ? Math.ceil((progress.planUntil - Date.now()) / 86400000) : 0
  return (
    <div className="grid gap-3 text-left">
      {paid && (
        <p className="rounded-xl bg-[#E6F6FF] px-3 py-2 text-center text-sm font-extrabold text-[#1679A8]">
          Pase pagado {PLANS[paid.tier].name}: vigente hasta el {new Date(paid.until).toLocaleDateString('es-CO', { day: 'numeric', month: 'long' })}
        </p>
      )}
      {active && !paid && (
        <p className="rounded-xl bg-[#E5F8D4] px-3 py-2 text-center text-sm font-extrabold text-[#3C8A00]">
          Tienes el plan {active.name}: te quedan {daysLeft} {daysLeft === 1 ? 'día' : 'días'}
        </p>
      )}
      {(Object.keys(PLANS) as PlanTier[]).map((tier, i) => {
        const plan = PLANS[tier]
        const st = STYLE[tier]
        const mine = active && progress.planTier === tier
        return (
          <motion.div
            key={tier}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border-2 border-b-4 p-3"
            style={{ background: st.bg, borderColor: st.border }}
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden>
                {st.emoji}
              </span>
              <h3 className="flex-1 text-lg font-extrabold" style={{ color: st.text }}>
                {plan.name}
                {tier === 'oro' && <span className="ml-2 rounded-lg bg-[#FFC800] px-1.5 py-0.5 text-[10px] uppercase text-white">Mejor que Plata</span>}
              </h3>
              <span className="text-sm font-extrabold text-[#6B6B6B]">{PLAN_DAYS} días</span>
            </div>
            <ul className="mt-1 space-y-0.5 text-sm font-bold text-[#4B4B4B]">
              {perks(tier).map((t) => (
                <li key={t}>✓ {t}</li>
              ))}
            </ul>
            <Button3D
              variant="blue"
              size="sm"
              className="mt-2 w-full"
              disabled={progress.gems < plan.cost}
              onClick={() => {
                if (!buyPlan(tier)) return
                sounds.fanfare()
                setMsg(`¡Plan ${plan.name} activado por ${PLAN_DAYS} días!`)
                onBought?.()
              }}
            >
              {mine ? `Sumar ${PLAN_DAYS} días` : 'Activar'} por {plan.cost} 💎
            </Button3D>
            {money && (
              <>
                <Button3D
                  variant="primary"
                  size="sm"
                  className="mt-2 w-full"
                  disabled={!user || paying !== null}
                  onClick={async () => {
                    setPaying(tier)
                    setMsg(null)
                    const err = await startCheckout(tier)
                    if (err) {
                      setMsg(err)
                      setPaying(null)
                    }
                  }}
                >
                  {paying === tier ? 'Abriendo el pago…' : `Comprar con dinero · ${formatCop(PAID_PRICES_COP[tier])}`}
                </Button3D>
                <p className="mt-1 text-center text-xs font-bold text-[#6B6B6B]">Pase de {PAID_DAYS} días, no se renueva solo</p>
              </>
            )}
          </motion.div>
        )
      })}
      <p className="text-center text-xs font-bold text-[#6B6B6B]">
        Con gemas el plan dura {PLAN_DAYS} días (tienes {progress.gems} 💎). Las gemas se ganan con lecciones nuevas, desafíos, partidas y el cofre del día.
      </p>
      {money && (
        <p className="text-center text-xs font-bold text-[#6B6B6B]">
          {!user && 'Para comprar con dinero necesitas una cuenta (en Logros → Tu cuenta). '}
          Pagas con tarjeta, PSE o Nequi a través de Wompi.{' '}
          <a href={`${import.meta.env.BASE_URL}terminos.html`} target="_blank" rel="noreferrer" className="text-[#1CB0F6] underline">
            Términos, precios y reembolsos
          </a>
        </p>
      )}
      {msg && <p className="text-center font-extrabold text-[#58A700]">{msg}</p>}
    </div>
  )
}

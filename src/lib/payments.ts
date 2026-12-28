import { supabase } from './supabase'
import type { PlanTier, ServerPlan } from '../store/useProgress'

/** Precio en COP de cada pase de 30 días, solo para mostrar (el cobro real lo fija el servidor en create-checkout) */
export const PAID_PRICES_COP: Record<PlanTier, number> = { plata: 9900, oro: 19900, diamante: 34900 }
export const PAID_DAYS = 30
export const formatCop = (n: number) => `$${n.toLocaleString('es-CO')} COP`

/**
 * ¿Se muestra «Comprar con dinero»? Apagado hasta que Wompi esté configurado.
 * Para encenderlo: VITE_PAYMENTS=true en .env.production (y Supabase configurado).
 */
export const paymentsAvailable = !!supabase && import.meta.env.VITE_PAYMENTS === 'true'

/** Abre la página de pago de Wompi para un plan. Devuelve un mensaje si no se pudo. */
export async function startCheckout(tier: PlanTier): Promise<string | null> {
  if (!supabase) return 'Los pagos no están disponibles'
  const { data, error } = await supabase.functions.invoke('create-checkout', { body: { tier } })
  if (error || typeof data?.url !== 'string') {
    const ctx = (error as { context?: Response } | null)?.context
    const msg = ctx ? ((await ctx.json().catch(() => null)) as { error?: string } | null)?.error : null
    return msg ?? 'No se pudo abrir el pago. Inténtalo más tarde.'
  }
  window.location.href = data.url
  return null
}

/** El plan pagado vigente según la tabla subscriptions (null si no hay o no se pudo leer) */
export async function fetchServerPlan(): Promise<ServerPlan | null> {
  if (!supabase) return null
  const { data, error } = await supabase.from('subscriptions').select('tier, paid_until').maybeSingle()
  if (error || !data) return null
  const until = new Date(data.paid_until as string).getTime()
  return until > Date.now() ? { tier: data.tier as PlanTier, until } : null
}

/** ¿Ya registró el servidor este pago? (lo escribe solo el webhook, si fue aprobado) */
export async function paymentConfirmed(id: string): Promise<boolean> {
  if (!supabase) return false
  const { data } = await supabase.from('payments').select('id').eq('id', id).maybeSingle()
  return !!data
}

// Kiko - Juega y aprende: crea el pago de un plan con Wompi (Web Checkout) y devuelve el enlace.
// Verify JWT: ON. Secretos de Supabase que necesita:
//   WOMPI_PUBLIC_KEY       (pub_test_… en pruebas)
//   WOMPI_INTEGRITY_SECRET (test_integrity_… en pruebas)
// El precio lo fija esta función, nunca la app. Debe coincidir con PRICES de payment-webhook.
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

/** Precio en pesos colombianos (COP) de cada pase de 30 días */
const PRICES: Record<string, number> = { plata: 9900, oro: 19900, diamante: 34900 }

/** A dónde vuelve la persona después de pagar (Wompi añade ?id=<transacción>) */
const APP_URL = 'https://pio-cyber.github.io/parlo/'

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
const sha256 = async (s: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return new Response('no', { status: 405, headers: cors })

  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data, error } = await admin.auth.getUser(token)
  if (error || !data.user) return Response.json({ error: 'Necesitas una cuenta para pagar' }, { status: 401, headers: cors })

  const { tier } = await req.json().catch(() => ({ tier: null }))
  const price = PRICES[tier as string]
  if (!price) return Response.json({ error: 'Plan no válido' }, { status: 400, headers: cors })

  const publicKey = Deno.env.get('WOMPI_PUBLIC_KEY')
  const integrity = Deno.env.get('WOMPI_INTEGRITY_SECRET')
  if (!publicKey || !integrity) return Response.json({ error: 'Los pagos aún no están configurados' }, { status: 503, headers: cors })

  // Referencia única: plan, usuario y un número al azar. El webhook la lee para saber a quién activar.
  const rand = crypto.getRandomValues(new Uint32Array(2)).join('')
  const reference = `kiko_${tier}_${data.user.id}_${rand}`
  const amountInCents = String(price * 100)
  const currency = 'COP'
  // El enlace vale 30 minutos
  const expiration = new Date(Date.now() + 30 * 60 * 1000).toISOString()
  // Firma de integridad según Wompi: SHA256(referencia + monto en centavos + moneda + fecha de expiración + secreto)
  const signature = await sha256(`${reference}${amountInCents}${currency}${expiration}${integrity}`)

  const url = new URL('https://checkout.wompi.co/p/')
  url.searchParams.set('public-key', publicKey)
  url.searchParams.set('currency', currency)
  url.searchParams.set('amount-in-cents', amountInCents)
  url.searchParams.set('reference', reference)
  url.searchParams.set('signature:integrity', signature)
  url.searchParams.set('expiration-time', expiration)
  url.searchParams.set('redirect-url', APP_URL)
  return Response.json({ url: url.toString() }, { headers: cors })
})

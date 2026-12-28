// Kiko - Juega y aprende: Wompi avisa aquí cuando cambia una transacción, y se activa el plan pagado.
// Verify JWT: OFF (quien llama es Wompi). Se comprueba la firma del evento con el secreto de eventos.
// Secretos de Supabase que necesita:
//   WOMPI_EVENTS_SECRET (test_events_… en pruebas)
//   WOMPI_ENV           "test" en pruebas, "prod" cuando se cobre de verdad (debe coincidir con el evento)
// No usa librerías: así la misma lógica se prueba con Vitest.

/** Precio en COP de cada pase de 30 días. Debe coincidir con create-checkout. */
export const PRICES: Record<string, number> = { plata: 9900, oro: 19900, diamante: 34900 }

const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
const sha256 = async (s: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))

type Json = Record<string, unknown>
/** Lee un valor por ruta, por ejemplo "transaction.id" dentro de data */
const at = (obj: unknown, path: string) => path.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Json)[k] : undefined), obj)

/**
 * Firma de Wompi: SHA256 de los valores de signature.properties (en su orden, leídos de data),
 * seguidos del timestamp y del secreto de eventos.
 */
export async function validSignature(event: Json, secret: string, headerChecksum?: string | null): Promise<boolean> {
  const sig = event.signature as { properties?: unknown; checksum?: unknown } | undefined
  if (!sig || !Array.isArray(sig.properties) || typeof sig.checksum !== 'string' || !secret) return false
  if (typeof event.timestamp !== 'number' && typeof event.timestamp !== 'string') return false
  const values = sig.properties.map((p) => at(event.data, String(p)))
  if (values.some((v) => v === undefined || v === null)) return false
  const expected = await sha256(values.map(String).join('') + String(event.timestamp) + secret)
  const given = sig.checksum.toLowerCase()
  if (headerChecksum && headerChecksum.toLowerCase() !== given) return false
  return given.length === expected.length && [...given].every((c, i) => c === expected[i])
}

/** La referencia la creó create-checkout: kiko_<plan>_<usuario>_<número> */
export function parseReference(ref: unknown): { tier: string; userId: string } | null {
  const m = typeof ref === 'string' ? /^kiko_(plata|oro|diamante)_([0-9a-f-]{36})_\d+$/.exec(ref) : null
  return m ? { tier: m[1], userId: m[2] } : null
}

export type Grant = (a: { id: string; userId: string; tier: string; amountCop: number; status: string }) => Promise<boolean>

/** Decide qué hacer con un evento. Devuelve el código HTTP y la respuesta. */
export async function handleEvent(
  body: string,
  opts: { secret: string; environment?: string; headerChecksum?: string | null },
  grant: Grant,
): Promise<{ status: number; body: Json }> {
  let event: Json
  try {
    event = JSON.parse(body)
  } catch {
    return { status: 400, body: { error: 'JSON no válido' } }
  }
  if (!(await validSignature(event, opts.secret, opts.headerChecksum))) return { status: 401, body: { error: 'firma no válida' } }
  // A partir de aquí respondemos 200 aunque no hagamos nada, para que Wompi no reintente.
  if (opts.environment && event.environment !== opts.environment) return { status: 200, body: { ignored: 'otro ambiente' } }
  if (event.event !== 'transaction.updated') return { status: 200, body: { ignored: event.event } }
  const tx = at(event.data, 'transaction') as Json | undefined
  if (!tx || tx.status !== 'APPROVED') return { status: 200, body: { ignored: 'no aprobada' } }
  const ref = parseReference(tx.reference)
  if (!ref) return { status: 200, body: { ignored: 'referencia desconocida' } }
  const price = PRICES[ref.tier]
  if (tx.currency !== 'COP' || tx.amount_in_cents !== price * 100) return { status: 200, body: { ignored: 'monto no coincide' } }
  const isNew = await grant({ id: String(tx.id), userId: ref.userId, tier: ref.tier, amountCop: price, status: 'APPROVED' })
  return { status: 200, body: { granted: isNew ? ref.tier : null, duplicate: !isNew } }
}

// En Supabase (Deno) se publica como función; en las pruebas solo se importan las de arriba.
const deno = (globalThis as { Deno?: { serve: (h: (r: Request) => Promise<Response>) => void; env: { get: (k: string) => string | undefined } } }).Deno
if (deno) {
  deno.serve(async (req) => {
    if (req.method !== 'POST') return new Response('no', { status: 405 })
    const secret = deno.env.get('WOMPI_EVENTS_SECRET')
    if (!secret) return new Response('sin configurar', { status: 503 })
    const url = deno.env.get('SUPABASE_URL')!
    const service = deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const grant: Grant = async (a) => {
      const r = await fetch(`${url}/rest/v1/rpc/grant_paid_plan`, {
        method: 'POST',
        headers: { apikey: service, Authorization: `Bearer ${service}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_id: a.id, p_user: a.userId, p_tier: a.tier, p_amount: a.amountCop, p_status: a.status }),
      })
      if (!r.ok) throw new Error(await r.text())
      return (await r.json()) === true
    }
    try {
      const out = await handleEvent(
        await req.text(),
        { secret, environment: deno.env.get('WOMPI_ENV'), headerChecksum: req.headers.get('X-Event-Checksum') },
        grant,
      )
      return Response.json(out.body, { status: out.status })
    } catch (e) {
      // 500: Wompi lo reintentará más tarde
      return Response.json({ error: String(e) }, { status: 500 })
    }
  })
}

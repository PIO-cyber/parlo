import { PGlite } from '@electric-sql/pglite'
import checkoutSrc from '../../supabase/functions/create-checkout/index.ts?raw'
import paymentsSql from '../../supabase/payments.sql?raw'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { handleEvent, parseReference, PRICES, type Grant } from '../../supabase/functions/payment-webhook/index'
import { PAID_PRICES_COP } from '../lib/payments'
import { fuerzaCost, initialProgress, maxFuerza, planOf, progressFromData, setVerifiedServerPlan } from '../store/useProgress'

const SECRET = 'test_events_secreto_de_prueba'
const USER = '0f3c5d1e-2b4a-4c6d-8e9f-a1b2c3d4e5f6'
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')
const sha = async (s: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))

/** Un evento de Wompi firmado como lo firma Wompi (o con otra firma, si se pasa checksum) */
async function wompiEvent(tx: Record<string, unknown>, opts: { checksum?: string; environment?: string } = {}) {
  const timestamp = 1767000000
  const transaction = { id: '15113-1767000000-12345', currency: 'COP', status: 'APPROVED', reference: `kiko_oro_${USER}_123`, amount_in_cents: 19900 * 100, ...tx }
  const checksum = opts.checksum ?? (await sha(`${transaction.id}${transaction.status}${transaction.amount_in_cents}${timestamp}${SECRET}`))
  return JSON.stringify({
    event: 'transaction.updated',
    data: { transaction },
    environment: opts.environment ?? 'test',
    signature: { properties: ['transaction.id', 'transaction.status', 'transaction.amount_in_cents'], checksum },
    timestamp,
    sent_at: '2026-12-28T12:00:00.000Z',
  })
}

describe('el plan pagado solo vale si lo dice el servidor', () => {
  afterEach(() => setVerifiedServerPlan(null))
  const base = { xp: 0, completed: {}, course: 'de', heartsUpdatedAt: Date.now(), fuerzaV: 2, hearts: 20 }

  it('editar la copia del plan pagado en localStorage no da ningún beneficio', () => {
    const p = progressFromData({ ...base, paidTier: 'diamante', paidUntil: Date.now() + 365 * 86400000 })!
    expect(planOf(p)).toBeNull()
    expect(maxFuerza(p)).toBe(20)
    expect(fuerzaCost(p, false)).toBe(1)
  })
  it('con el plan confirmado por el servidor sí hay beneficios', () => {
    setVerifiedServerPlan({ tier: 'diamante', until: Date.now() + 86400000 })
    const p = progressFromData(base)!
    expect(planOf(p)?.unlimited).toBe(true)
    expect(fuerzaCost(p, false)).toBe(0)
  })
  it('un plan del servidor caducado no cuenta', () => {
    setVerifiedServerPlan({ tier: 'oro', until: Date.now() - 1 })
    expect(planOf(initialProgress())).toBeNull()
  })
  it('el pagado gana sobre el de gemas si es mejor', () => {
    setVerifiedServerPlan({ tier: 'diamante', until: Date.now() + 86400000 })
    const p = { ...initialProgress(), planTier: 'plata', planUntil: Date.now() + 86400000 }
    expect(planOf(p)?.name).toBe('Diamante')
  })
})

describe('precios', () => {
  it('la app, create-checkout y el webhook usan los mismos precios', () => {
    const m = /const PRICES[^=]*=\s*(\{[^}]*\})/.exec(checkoutSrc)!
    const checkout = Function(`return (${m[1]})`)()
    expect(checkout).toEqual(PRICES)
    expect(PAID_PRICES_COP).toEqual(PRICES)
  })
})

describe('webhook de Wompi', () => {
  const calls: Parameters<Grant>[0][] = []
  const fakeGrant: Grant = async (a) => {
    calls.push(a)
    return true
  }
  afterEach(() => (calls.length = 0))

  it('lee el plan y el usuario de la referencia', () => {
    expect(parseReference(`kiko_oro_${USER}_99`)).toEqual({ tier: 'oro', userId: USER })
    expect(parseReference(`kiko_platino_${USER}_99`)).toBeNull()
    expect(parseReference('otra-cosa')).toBeNull()
  })
  it('con firma falsa responde 401 y no activa nada', async () => {
    const r = await handleEvent(await wompiEvent({}, { checksum: 'a'.repeat(64) }), { secret: SECRET }, fakeGrant)
    expect(r.status).toBe(401)
    expect(calls).toHaveLength(0)
  })
  it('con otro secreto la firma tampoco vale', async () => {
    const r = await handleEvent(await wompiEvent({}), { secret: 'test_events_otro' }, fakeGrant)
    expect(r.status).toBe(401)
    expect(calls).toHaveLength(0)
  })
  it('si cambian el monto después de firmar, la firma no vale', async () => {
    const body = (await wompiEvent({})).replace('1990000', '100')
    expect((await handleEvent(body, { secret: SECRET }, fakeGrant)).status).toBe(401)
  })
  it('un pago aprobado con el monto correcto activa el plan', async () => {
    const r = await handleEvent(await wompiEvent({}), { secret: SECRET, environment: 'test' }, fakeGrant)
    expect(r.status).toBe(200)
    expect(calls).toEqual([{ id: '15113-1767000000-12345', userId: USER, tier: 'oro', amountCop: 19900, status: 'APPROVED' }])
  })
  it('no activa nada si el pago no está aprobado', async () => {
    for (const status of ['DECLINED', 'PENDING', 'VOIDED', 'ERROR']) await handleEvent(await wompiEvent({ status }), { secret: SECRET }, fakeGrant)
    expect(calls).toHaveLength(0)
  })
  it('no activa nada si el monto no es el precio del plan', async () => {
    await handleEvent(await wompiEvent({ amount_in_cents: 990000 }), { secret: SECRET }, fakeGrant) // precio de Plata con referencia de Oro
    await handleEvent(await wompiEvent({ currency: 'USD' }), { secret: SECRET }, fakeGrant)
    expect(calls).toHaveLength(0)
  })
  it('ignora eventos del otro ambiente (pruebas contra producción)', async () => {
    await handleEvent(await wompiEvent({}, { environment: 'prod' }), { secret: SECRET, environment: 'test' }, fakeGrant)
    expect(calls).toHaveLength(0)
  })

  describe('con la base de datos de verdad (supabase/payments.sql)', () => {
    let db: PGlite
    beforeAll(async () => {
      db = new PGlite()
      await db.exec(`
        create role anon; create role authenticated;
        create schema auth;
        create table auth.users (id uuid primary key);
        create function auth.uid() returns uuid language sql stable as $$ select null::uuid $$;
      `)
      await db.exec(paymentsSql)
      await db.query('insert into auth.users values ($1)', [USER])
    }, 60_000) // arrancar Postgres de prueba puede tardar
    const sqlGrant: Grant = async (a) =>
      (await db.query<{ r: boolean }>('select grant_paid_plan($1,$2,$3,$4,$5) r', [a.id, a.userId, a.tier, a.amountCop, a.status])).rows[0].r
    const daysLeft = async () => {
      const r = await db.query<{ paid_until: Date }>('select paid_until from subscriptions where user_id = $1', [USER])
      return r.rows.length ? (new Date(r.rows[0].paid_until).getTime() - Date.now()) / 86400000 : 0
    }

    it('con firma falsa no se guarda nada', async () => {
      await handleEvent(await wompiEvent({}, { checksum: 'b'.repeat(64) }), { secret: SECRET }, sqlGrant)
      expect(await daysLeft()).toBe(0)
      expect((await db.query('select * from payments')).rows).toHaveLength(0)
    })
    it('el mismo pago enviado dos veces suma 30 días una sola vez', async () => {
      const body = await wompiEvent({})
      const first = await handleEvent(body, { secret: SECRET }, sqlGrant)
      const second = await handleEvent(body, { secret: SECRET }, sqlGrant)
      expect(first.body.granted).toBe('oro')
      expect(second.body.duplicate).toBe(true)
      expect(await daysLeft()).toBeCloseTo(30, 1)
      expect((await db.query('select * from payments')).rows).toHaveLength(1)
    })
    it('otro pago distinto sí suma otros 30 días', async () => {
      await handleEvent(await wompiEvent({ id: '15113-1767000000-99999' }), { secret: SECRET }, sqlGrant)
      expect(await daysLeft()).toBeCloseTo(60, 1)
    })
  })
})

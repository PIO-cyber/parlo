// Kiko - Juega y aprende: manda el recordatorio diario por Web Push.
// Se ejecuta cada 15 minutos (supabase/push_cron.sql). Avisa a quien ya pasó su hora en su zona horaria
// y todavía no cumplió la meta de hoy. Secretos: VAPID_PRIVATE_KEY, VAPID_PUBLIC_KEY, CRON_SECRET.
// SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY los pone Supabase solo.
import { createClient } from 'npm:@supabase/supabase-js@2'
import webpush from 'npm:web-push@3.6.7'

const env = (k: string) => Deno.env.get(k) ?? ''

/** Fecha (AAAA-MM-DD) y minutos desde medianoche en una zona horaria */
function localNow(timeZone: string): { day: string; minutes: number } {
  let tz = timeZone
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: tz })
  } catch {
    tz = 'UTC'
  }
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  )
  return { day: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) }
}

Deno.serve(async (req) => {
  if (!env('CRON_SECRET') || req.headers.get('x-cron-secret') !== env('CRON_SECRET')) return new Response('no', { status: 401 })
  webpush.setVapidDetails('mailto:kiko@example.com', env('VAPID_PUBLIC_KEY'), env('VAPID_PRIVATE_KEY'))
  const db = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'))

  const { data: subs, error } = await db.from('push_subscriptions').select('*')
  if (error) return new Response(error.message, { status: 500 })
  const users = [...new Set((subs ?? []).map((s) => s.user_id))]
  const { data: rows } = users.length ? await db.from('progress').select('user_id, data').in('user_id', users) : { data: [] }
  const progress = new Map((rows ?? []).map((r) => [r.user_id, r.data]))

  let sent = 0
  for (const s of subs ?? []) {
    const { day, minutes } = localNow(s.time_zone)
    const [h, m] = String(s.reminder_time).split(':').map(Number)
    if (s.last_sent_day === day || minutes < h * 60 + m) continue
    const p = progress.get(s.user_id) ?? {}
    const goal = Number(p.dailyGoal) || 10
    const xpToday = p.today?.day === day ? Number(p.today.xp) || 0 : 0
    if (xpToday >= goal) {
      await db.from('push_subscriptions').update({ last_sent_day: day }).eq('id', s.id)
      continue
    }
    const streak = Number(p.streak) || 0
    const payload = JSON.stringify({
      title: streak > 0 ? `🔥 ¡No pierdas tu racha de ${streak} ${streak === 1 ? 'día' : 'días'}!` : '🦊 Kiko te espera',
      body: `Te faltan ${goal - xpToday} XP para tu meta de hoy. Una lección y listo.`,
    })
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 3600 })
      sent++
      await db.from('push_subscriptions').update({ last_sent_day: day }).eq('id', s.id)
    } catch (e) {
      // 404/410: la suscripción ya no existe (desinstaló o quitó el permiso)
      const code = (e as { statusCode?: number }).statusCode
      if (code === 404 || code === 410) await db.from('push_subscriptions').delete().eq('id', s.id)
    }
  }
  return Response.json({ checked: subs?.length ?? 0, sent })
})

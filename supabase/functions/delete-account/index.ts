// Kiko - Juega y aprende: borra la cuenta de quien llama.
// Con su sesión se sabe quién es; con la service role key se borra el usuario. Las tablas
// (progress, profiles, league_entries, push_subscriptions) tienen «on delete cascade», así que se borran solas.
import { createClient } from 'npm:@supabase/supabase-js@2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return new Response('no', { status: 405, headers: cors })
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
  if (!token) return Response.json({ error: 'sin sesión' }, { status: 401, headers: cors })

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data, error } = await admin.auth.getUser(token)
  if (error || !data.user) return Response.json({ error: 'sesión no válida' }, { status: 401, headers: cors })

  const { error: delError } = await admin.auth.admin.deleteUser(data.user.id)
  if (delError) return Response.json({ error: delError.message }, { status: 500, headers: cors })
  return Response.json({ deleted: true }, { headers: cors })
})

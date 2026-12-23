import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Datos públicos del proyecto de Supabase (la clave «publishable/anon» puede ir en la web:
// la base de datos se protege con las reglas de supabase/schema.sql).
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

/** Forzar el botón de Google sin preguntar a Supabase (VITE_AUTH_GOOGLE=true) */
const googleForced = import.meta.env.VITE_AUTH_GOOGLE === 'true'

/** Cliente de Supabase, o null si la app se construyó sin configurar las cuentas. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null

let googleCheck: Promise<boolean> | null = null
/** ¿Está activado «Entrar con Google» en Supabase? Se pregunta una vez, así basta con activarlo allí. */
export function checkGoogleEnabled(): Promise<boolean> {
  if (googleForced) return Promise.resolve(true)
  if (!url || !key) return Promise.resolve(false)
  googleCheck ??= fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
    .then((r) => r.json())
    .then((s) => s?.external?.google === true)
    .catch(() => false)
  return googleCheck
}

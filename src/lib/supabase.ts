import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Datos públicos del proyecto de Supabase (la clave «publishable/anon» puede ir en la web:
// la base de datos se protege con las reglas de supabase/schema.sql).
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

/** ¿Está activado «Entrar con Google» en Supabase? */
export const googleEnabled = import.meta.env.VITE_AUTH_GOOGLE === 'true'

/** Cliente de Supabase, o null si la app se construyó sin configurar las cuentas. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null

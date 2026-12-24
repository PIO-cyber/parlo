import type { User } from '@supabase/supabase-js'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import type { Progress } from '../types'
import { progressFromData, useProgress } from './useProgress'

export type SyncStatus = 'idle' | 'loading' | 'saving' | 'saved' | 'error'

interface AccountApi {
  /** ¿La app tiene las cuentas configuradas? */
  enabled: boolean
  user: User | null
  /** Sesión iniciada y todavía trayendo el progreso de la nube */
  loading: boolean
  /** Progreso ya sincronizado con la cuenta */
  synced: boolean
  status: SyncStatus
  /** Progreso en la nube distinto del de este dispositivo: hay que elegir */
  conflict: { cloud: Progress; local: Progress } | null
  signInWithEmail: (email: string) => Promise<string | null>
  signInWithGoogle: () => Promise<string | null>
  signOut: () => Promise<void>
  /** Borra la cuenta en Supabase (progreso, apodo, liga y avisos) y limpia este dispositivo. Devuelve un error o null. */
  deleteAccount: () => Promise<string | null>
  resolveConflict: (keep: 'cloud' | 'local') => void
}

const Ctx = createContext<AccountApi | null>(null)

const redirectTo = () => `${window.location.origin}${import.meta.env.BASE_URL}`
/** Progreso sin nada que valga la pena guardar (p. ej. un navegador nuevo que aún no pasó la bienvenida) */
/** Mismo progreso a efectos prácticos: mismo XP y mismas lecciones (vidas, racha o premios de logros pueden diferir un poco) */
const sameProgress = (a: Progress, b: Progress) =>
  a.xp === b.xp && Object.keys(a.completed).length === Object.keys(b.completed).length
const isFresh = (p: Progress) => !p.onboarded || (p.xp === 0 && Object.keys(p.completed).length === 0)

/** Cuenta (Supabase) y sincronización del progreso con la nube. */
export function AccountProvider({ children }: { children: ReactNode }) {
  const { progress, replaceProgress, reset } = useProgress()
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<SyncStatus>('idle')
  const [conflict, setConflict] = useState<{ cloud: Progress; local: Progress } | null>(null)
  // Solo se sube el progreso cuando ya se sabe qué hay en la nube
  const [ready, setReady] = useState(false)
  const progressRef = useRef(progress)
  progressRef.current = progress

  const upload = useCallback(async (uid: string, data: Progress) => {
    if (!supabase) return
    setStatus('saving')
    const { error } = await supabase.from('progress').upsert({ user_id: uid, data, updated_at: new Date().toISOString() })
    setStatus(error ? 'error' : 'saved')
  }, [])

  // Al entrar: traer lo de la nube y decidir con qué progreso seguir
  const pull = useCallback(
    async (u: User) => {
      if (!supabase) return
      setReady(false)
      setStatus('loading')
      const { data, error } = await supabase.from('progress').select('data').eq('user_id', u.id).maybeSingle()
      if (error) return setStatus('error')
      const local = progressRef.current
      const cloud = data ? progressFromData(data.data) : null
      if (!cloud || !cloud.onboarded) {
        // La nube no tiene nada útil: se sube lo de este dispositivo (si ya pasó la bienvenida)
        if (local.onboarded) await upload(u.id, local)
        else setStatus('idle')
      } else if (isFresh(local) || sameProgress(cloud, local)) {
        replaceProgress(cloud)
        setStatus('saved')
      } else {
        setConflict({ cloud, local })
        setStatus('idle')
        return
      }
      setReady(true)
    },
    [replaceProgress, upload],
  )

  // Se escucha la sesión una sola vez (cada suscripción nueva repite el aviso de sesión)
  const pullRef = useRef(pull)
  pullRef.current = pull
  useEffect(() => {
    if (!supabase) return
    let lastUser: string | null = null
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      const u = session?.user ?? null
      setUser(u)
      if (!u) {
        lastUser = null
        setReady(false)
        setStatus('idle')
        setConflict(null)
      } else if ((event === 'INITIAL_SESSION' || event === 'SIGNED_IN') && lastUser !== u.id) {
        lastUser = u.id
        // fuera del callback, como recomienda Supabase
        window.setTimeout(() => void pullRef.current(u))
      }
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // Guardar en la nube cada cambio (agrupados cada 1,5 s)
  useEffect(() => {
    // Un progreso a medias de la bienvenida no se sube: podría tapar el de la cuenta
    if (!user || !ready || !progress.onboarded) return
    const t = window.setTimeout(() => void upload(user.id, progress), 1500)
    return () => window.clearTimeout(t)
  }, [progress, user, ready, upload])

  const api = useMemo<AccountApi>(
    () => ({
      enabled: !!supabase,
      user,
      loading: !!user && !ready && !conflict,
      synced: !!user && ready,
      status,
      conflict,
      signInWithEmail: async (email) => {
        if (!supabase) return 'Las cuentas no están activadas.'
        const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo() } })
        return error ? error.message : null
      },
      signInWithGoogle: async () => {
        if (!supabase) return 'Las cuentas no están activadas.'
        const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirectTo() } })
        return error ? error.message : null
      },
      signOut: async () => {
        await supabase?.auth.signOut()
      },
      deleteAccount: async () => {
        if (!supabase || !user) return 'No hay sesión.'
        const { error } = await supabase.functions.invoke('delete-account', { method: 'POST' })
        if (error) return 'No se pudo borrar la cuenta. Revisa tu conexión e inténtalo otra vez.'
        try {
          const reg = await navigator.serviceWorker?.getRegistration()
          await (await reg?.pushManager.getSubscription())?.unsubscribe()
        } catch {
          /* sin avisos que quitar */
        }
        await supabase.auth.signOut()
        localStorage.removeItem('kiko-league-pending')
        reset()
        return null
      },
      resolveConflict: (keep) => {
        if (!conflict || !user) return
        const chosen = keep === 'cloud' ? conflict.cloud : conflict.local
        replaceProgress(chosen)
        setConflict(null)
        setReady(true)
        void upload(user.id, chosen)
      },
    }),
    [user, ready, status, conflict, replaceProgress, upload, reset],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useAccount() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAccount debe usarse dentro de <AccountProvider>')
  return ctx
}

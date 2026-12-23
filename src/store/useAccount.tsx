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
  status: SyncStatus
  /** Progreso en la nube distinto del de este dispositivo: hay que elegir */
  conflict: { cloud: Progress; local: Progress } | null
  signInWithEmail: (email: string) => Promise<string | null>
  signInWithGoogle: () => Promise<string | null>
  signOut: () => Promise<void>
  resolveConflict: (keep: 'cloud' | 'local') => void
}

const Ctx = createContext<AccountApi | null>(null)

const redirectTo = () => `${window.location.origin}${import.meta.env.BASE_URL}`
const isFresh = (p: Progress) => p.xp === 0 && Object.keys(p.completed).length === 0

/** Cuenta (Supabase) y sincronización del progreso con la nube. */
export function AccountProvider({ children }: { children: ReactNode }) {
  const { progress, replaceProgress } = useProgress()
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
      if (!cloud) {
        await upload(u.id, local) // primera vez: se sube lo de este dispositivo
      } else if (isFresh(local) || JSON.stringify(cloud) === JSON.stringify(local)) {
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

  useEffect(() => {
    if (!supabase) return
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      const u = session?.user ?? null
      setUser(u)
      if (!u) {
        setReady(false)
        setStatus('idle')
        setConflict(null)
      } else if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
        // fuera del callback, como recomienda Supabase
        window.setTimeout(() => void pull(u))
      }
    })
    return () => data.subscription.unsubscribe()
  }, [pull])

  // Guardar en la nube cada cambio (agrupados cada 1,5 s)
  useEffect(() => {
    if (!user || !ready) return
    const t = window.setTimeout(() => void upload(user.id, progress), 1500)
    return () => window.clearTimeout(t)
  }, [progress, user, ready, upload])

  const api = useMemo<AccountApi>(
    () => ({
      enabled: !!supabase,
      user,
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
      resolveConflict: (keep) => {
        if (!conflict || !user) return
        const chosen = keep === 'cloud' ? conflict.cloud : conflict.local
        replaceProgress(chosen)
        setConflict(null)
        setReady(true)
        void upload(user.id, chosen)
      },
    }),
    [user, status, conflict, replaceProgress, upload],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useAccount() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAccount debe usarse dentro de <AccountProvider>')
  return ctx
}

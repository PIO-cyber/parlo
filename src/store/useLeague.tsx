import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import { useAccount } from './useAccount'
import { useProgress } from './useProgress'

export const TIERS = [
  { name: 'Bronce', emoji: '🥉', color: '#CD7F32', light: '#FBEBDD' },
  { name: 'Plata', emoji: '🥈', color: '#8E9196', light: '#EEF0F2' },
  { name: 'Oro', emoji: '🥇', color: '#E5A800', light: '#FFF5D6' },
  { name: 'Zafiro', emoji: '💎', color: '#1899D6', light: '#DDF4FF' },
  { name: 'Diamante', emoji: '👑', color: '#9B51E0', light: '#F6EBFF' },
]

export interface Profile {
  nickname: string
  tier: number
}
export interface BoardRow {
  nickname: string
  xp: number
  is_me: boolean
  tier: number
}
export interface Rollover {
  old_tier: number
  new_tier: number
  position: number
  players: number
  /** Gemas de premio (calculadas en la app) */
  gems?: number
}

/** Premio por el puesto de la semana: subir da más, pero participar siempre da algo */
export function rolloverGems(r: Rollover): number {
  if (r.new_tier > r.old_tier) return r.position === 1 ? 60 : 40
  if (r.new_tier < r.old_tier) return 5
  return 15
}

interface LeagueApi {
  /** undefined = cargando · null = aún sin apodo */
  profile: Profile | null | undefined
  board: BoardRow[] | null
  rollover: Rollover | null
  dismissRollover: () => void
  saveNickname: (nickname: string) => Promise<string | null>
  refresh: () => Promise<void>
}

const Ctx = createContext<LeagueApi | null>(null)
const PENDING_KEY = 'kiko-league-pending'
export const NICK_RE = /^[A-Za-z0-9_áéíóúÁÉÍÓÚñÑüÜ]{3,20}$/

/** Liga semanal: apodo, tabla y XP de la semana (se suma en el servidor). */
export function LeagueProvider({ children }: { children: ReactNode }) {
  const { user, synced } = useAccount()
  const { progress, addGems } = useProgress()
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined)
  const [board, setBoard] = useState<BoardRow[] | null>(null)
  const [rollover, setRollover] = useState<Rollover | null>(null)
  const prevXp = useRef<number | null>(null)
  // addGems cambia con cada progreso: con una ref, refresh no se recrea a cada rato
  const addGemsRef = useRef(addGems)
  addGemsRef.current = addGems

  const refresh = useCallback(async () => {
    if (!supabase || !user) return
    const { data: r } = await supabase.rpc('league_rollover')
    if (r && (r as Rollover).old_tier !== undefined) {
      // El servidor devuelve el cierre una sola vez: el premio también se da una sola vez
      const gems = rolloverGems(r as Rollover)
      addGemsRef.current(gems)
      setRollover({ ...(r as Rollover), gems })
    }
    const { data: p } = await supabase.from('profiles').select('nickname, tier').eq('user_id', user.id).maybeSingle()
    setProfile(p ?? null)
    if (!p) return setBoard(null)
    const { data: b } = await supabase.rpc('league_board')
    setBoard((b as BoardRow[] | null) ?? [])
  }, [user])

  useEffect(() => {
    setProfile(undefined)
    setBoard(null)
    if (user) void refresh()
  }, [user, refresh])

  // Sube el XP ganado. El servidor limita cada suma (60 XP), pide 15 s entre sumas y pone un tope diario:
  // lo que no entra por la espera queda pendiente y se reintenta; lo que pasa del tope diario se pierde.
  const send = useCallback(async (amount: number) => {
    if (!supabase) return
    const pending = Number(localStorage.getItem(PENDING_KEY) ?? 0) || 0
    let left = Math.min(amount + pending, 300)
    localStorage.removeItem(PENDING_KEY)
    while (left > 0) {
      const chunk = Math.min(left, 60)
      const { data, error } = await supabase.rpc('add_league_xp', { amount: chunk })
      const res = (data ?? {}) as { added?: number; wait?: number }
      if (error || res.wait) {
        localStorage.setItem(PENDING_KEY, String(left))
        return
      }
      if ((res.added ?? chunk) < chunk) return // tope del día alcanzado
      left -= chunk
    }
  }, [])

  // Reintentar lo pendiente cada 20 s
  useEffect(() => {
    if (!synced || !profile) return
    const id = window.setInterval(() => {
      if (Number(localStorage.getItem(PENDING_KEY) ?? 0) > 0) void send(0).then(() => refresh())
    }, 20_000)
    return () => window.clearInterval(id)
  }, [synced, profile, send, refresh])

  useEffect(() => {
    const xp = progress.xp
    const prev = prevXp.current
    prevXp.current = xp
    if (!synced || !profile || prev === null) return
    const delta = xp - prev
    // Saltos grandes vienen de cargar otro progreso (la nube, un respaldo), no de jugar
    if (delta > 0 && delta <= 100) void send(delta).then(() => refresh())
  }, [progress.xp, synced, profile, send, refresh])

  const api = useMemo<LeagueApi>(
    () => ({
      profile,
      board,
      rollover,
      dismissRollover: () => setRollover(null),
      refresh,
      saveNickname: async (nickname) => {
        if (!supabase || !user) return 'Entra con tu cuenta primero.'
        if (!NICK_RE.test(nickname)) return 'Usa de 3 a 20 letras, números o _ (sin espacios).'
        const { error } = profile
          ? await supabase.from('profiles').update({ nickname }).eq('user_id', user.id)
          : await supabase.from('profiles').insert({ user_id: user.id, nickname })
        if (error) return error.code === '23505' ? 'Ese apodo ya lo tiene otra persona. Prueba con otro.' : 'No se pudo guardar. Inténtalo otra vez.'
        await refresh()
        return null
      },
    }),
    [profile, board, rollover, refresh, user],
  )

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useLeague() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLeague debe usarse dentro de <LeagueProvider>')
  return ctx
}

/** Tiempo hasta el cierre de la semana (lunes 00:00 UTC). */
export function timeToWeekEnd(now = new Date()): string {
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  end.setUTCDate(end.getUTCDate() + ((8 - end.getUTCDay()) % 7 || 7))
  const h = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 3_600_000))
  return h >= 24 ? `${Math.floor(h / 24)} d ${h % 24} h` : `${h} h`
}

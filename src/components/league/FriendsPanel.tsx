import { Copy, Share2, UserMinus, UserPlus } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { dayKey, useProgress } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'
import { NickAvatar } from './LeagueScreen'

interface Friend {
  nickname: string
  friend_code: string
  streak: number
  last_active: string | null
  total_xp: number
  week_xp: number
}

/** Código que llegó en un enlace de invitación (?amigo=ABC123) */
const INVITE_KEY = 'kiko-invite-code'
const CODE_RE = /^[A-Z2-9]{6}$/
export function rememberInvite() {
  const c = new URLSearchParams(location.search).get('amigo')?.toUpperCase()
  if (c && CODE_RE.test(c)) sessionStorage.setItem(INVITE_KEY, c)
}

const dayDiff = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000)
/** La racha guardada vale solo si practicó hoy o ayer */
const liveStreak = (f: Friend, today = dayKey()) => (f.last_active && dayDiff(f.last_active, today) <= 1 ? f.streak : 0)

const ERRORS: Record<string, string> = {
  'código no válido': 'No hay nadie con ese código. Revisa las letras.',
  'es tu propio código': 'Ese es tu propio código 😄',
  'máximo 50 amigos': 'Ya tienes 50 amigos, el máximo.',
}

export function FriendsPanel() {
  const { progress } = useProgress()
  const [code, setCode] = useState<string | null>(null)
  const [friends, setFriends] = useState<Friend[] | null>(null)
  const [input, setInput] = useState(() => sessionStorage.getItem(INVITE_KEY) ?? '')
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)
  const [removing, setRemoving] = useState<Friend | null>(null)

  const load = useCallback(async () => {
    if (!supabase) return
    const [{ data: c }, { data: list }] = await Promise.all([supabase.rpc('my_friend_code'), supabase.rpc('friends_list')])
    if (typeof c === 'string') setCode(c)
    setFriends((list as Friend[] | null) ?? [])
  }, [])
  useEffect(() => {
    void load()
  }, [load])

  const add = async () => {
    const c = input.trim().toUpperCase()
    if (!supabase || !CODE_RE.test(c)) return setMsg({ ok: false, text: 'El código tiene 6 letras y números, por ejemplo K7XP2M.' })
    setBusy(true)
    const { data, error } = await supabase.rpc('add_friend', { code: c })
    setBusy(false)
    if (error) return setMsg({ ok: false, text: ERRORS[error.message] ?? 'No se pudo agregar. Inténtalo otra vez.' })
    sessionStorage.removeItem(INVITE_KEY)
    setInput('')
    setMsg({ ok: true, text: `¡${data} y tú ya son amigos! 🎉` })
    void load()
  }

  const remove = async (f: Friend) => {
    setRemoving(null)
    await supabase?.rpc('remove_friend', { code: f.friend_code })
    void load()
  }

  const link = code ? `${location.origin}${import.meta.env.BASE_URL}?amigo=${code}` : ''
  const share = async () => {
    const text = `¡Aprende conmigo en Kiko! Agrégame como amigo con mi código ${code}:`
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Kiko - Juega y aprende', text, url: link })
        return
      } catch {
        /* cancelado: se copia */
      }
    }
    await navigator.clipboard?.writeText(`${text} ${link}`)
    setMsg({ ok: true, text: 'Enlace copiado. ¡Pégalo donde quieras!' })
  }

  // Tú también sales en la tabla de amigos, para comparar
  const me = { nickname: 'Tú', streak: progress.streak, week_xp: -1, total_xp: progress.xp }
  const rows = [...(friends ?? []).map((f) => ({ ...f, streak: liveStreak(f) }))]

  return (
    <section className="mt-8" aria-labelledby="friends-title">
      <h2 id="friends-title" className="mb-3 text-xl font-extrabold text-[#4B4B4B]">
        👥 Amigos
      </h2>

      <div className="rounded-2xl border-2 border-[#E5E5E5] p-4">
        <p className="text-sm font-extrabold uppercase text-[#6B6B6B]">Tu código de amigo</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="flex-1 font-mono text-3xl font-black tracking-[0.2em] text-[#1899D6]">{code ?? '······'}</span>
          <button
            onClick={() => code && void navigator.clipboard?.writeText(code).then(() => setMsg({ ok: true, text: 'Código copiado.' }))}
            className="rounded-xl p-2 text-[#6B6B6B] hover:bg-[#F7F7F7]"
            aria-label="Copiar mi código"
            disabled={!code}
          >
            <Copy size={22} />
          </button>
          <Button3D size="sm" variant="blue" onClick={() => void share()} disabled={!code}>
            <Share2 size={18} className="mr-1 inline" /> Invitar
          </Button3D>
        </div>

        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            void add()
          }}
        >
          <label htmlFor="friend-code" className="sr-only">
            Código de tu amigo
          </label>
          <input
            id="friend-code"
            value={input}
            onChange={(e) => setInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))}
            placeholder="Código de tu amigo"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl border-2 border-[#E5E5E5] px-3 py-2 font-mono text-lg font-bold uppercase tracking-widest text-[#4B4B4B] outline-none focus:border-[#84D8FF]"
          />
          <Button3D size="sm" type="submit" disabled={busy || input.length !== 6}>
            <UserPlus size={18} className="mr-1 inline" /> Agregar
          </Button3D>
        </form>
        {msg && (
          <p role="status" className={`mt-2 text-sm font-extrabold ${msg.ok ? 'text-[#58A700]' : 'text-[#EA2B2B]'}`}>
            {msg.text}
          </p>
        )}
      </div>

      {friends === null ? (
        <p className="py-6 text-center font-bold text-[#6B6B6B]" role="status">
          Cargando amigos…
        </p>
      ) : friends.length === 0 ? (
        <p className="mt-3 rounded-2xl bg-[#F7F7F7] p-4 text-center font-bold text-[#6B6B6B]">
          Todavía no tienes amigos aquí. Comparte tu código y competid por la racha más larga.
        </p>
      ) : (
        <ol className="mt-3 overflow-hidden rounded-2xl border-2 border-[#E5E5E5]">
          <li className="flex items-center gap-3 border-b-2 border-[#F0F0F0] bg-[#DDF4FF] px-3 py-2.5">
            <NickAvatar nick="Tú" />
            <span className="flex-1 font-extrabold text-[#1899D6]">{me.nickname}</span>
            <span className="font-extrabold text-[#FF9600]">🔥 {me.streak}</span>
            <span className="w-24 text-right font-extrabold text-[#4B4B4B]">{me.total_xp} XP</span>
            <span className="w-8" />
          </li>
          {rows.map((f) => (
            <li key={f.friend_code} className="flex items-center gap-3 border-b-2 border-[#F0F0F0] px-3 py-2.5 last:border-b-0">
              <NickAvatar nick={f.nickname} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-extrabold text-[#4B4B4B]">{f.nickname}</span>
                <span className="block text-xs font-bold text-[#6B6B6B]">{f.week_xp} XP esta semana</span>
              </span>
              <span className={`font-extrabold ${f.streak ? 'text-[#FF9600]' : 'text-[#AFAFAF]'}`} aria-label={`racha de ${f.streak} días`}>
                🔥 {f.streak}
              </span>
              <span className="w-24 text-right font-extrabold text-[#4B4B4B]">{f.total_xp} XP</span>
              <button onClick={() => setRemoving(f)} className="w-8 rounded-lg p-1 text-[#AFAFAF] hover:bg-[#FFF2F2] hover:text-[#EA2B2B]" aria-label={`Quitar a ${f.nickname}`}>
                <UserMinus size={18} />
              </button>
            </li>
          ))}
        </ol>
      )}

      <Modal open={!!removing} onClose={() => setRemoving(null)}>
        <h2 className="mb-2 text-center text-2xl font-extrabold text-[#4B4B4B]">¿Quitar a {removing?.nickname}?</h2>
        <p className="mb-4 text-center font-bold text-[#6B6B6B]">Dejaréis de ver vuestras rachas. Podéis volver a agregaros con el código.</p>
        <div className="flex gap-3">
          <Button3D variant="secondary" full onClick={() => setRemoving(null)}>
            Cancelar
          </Button3D>
          <Button3D variant="danger" full onClick={() => removing && void remove(removing)}>
            Quitar
          </Button3D>
        </div>
      </Modal>
    </section>
  )
}

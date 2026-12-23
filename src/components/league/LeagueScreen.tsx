import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAccount } from '../../store/useAccount'
import { NICK_RE, TIERS, timeToWeekEnd, useLeague } from '../../store/useLeague'
import { AccountCard } from '../account/AccountCard'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'
import { Avatar } from '../wardrobe/Avatar'

const AVATAR_COLORS = ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF', '#FF4B4B', '#00CD9C', '#FFC800', '#2B70C9']
/** Círculo con la inicial del apodo; el color sale del apodo, así cada jugador tiene siempre el mismo */
function NickAvatar({ nick }: { nick: string }) {
  let h = 0
  for (const c of nick) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return (
    <span
      aria-hidden
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-black text-white"
      style={{ backgroundColor: AVATAR_COLORS[h % AVATAR_COLORS.length] }}
    >
      {nick[0]?.toUpperCase()}
    </span>
  )
}

const PROMOTE = 3
const DEMOTE = 3
const DEMOTE_MIN_PLAYERS = 8

function NicknameForm({ initial = '', onDone }: { initial?: string; onDone?: () => void }) {
  const { saveNickname } = useLeague()
  const [nick, setNick] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const valid = NICK_RE.test(nick)
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        setBusy(true)
        const err = await saveNickname(nick.trim())
        setBusy(false)
        setError(err)
        if (!err) onDone?.()
      }}
    >
      <label className="block text-sm font-extrabold text-[#4B4B4B]" htmlFor="nick">
        Tu apodo en la liga
      </label>
      <div className="mt-1 flex gap-2">
        <input
          id="nick"
          value={nick}
          onChange={(e) => (setNick(e.target.value.replace(/\s/g, '')), setError(null))}
          maxLength={20}
          placeholder="ZorroVeloz"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-xl border-2 border-[#E5E5E5] px-3 py-2 font-bold text-[#4B4B4B] focus:border-[#84D8FF] focus:outline-none"
        />
        <Button3D size="sm" type="submit" disabled={!valid || busy}>
          Guardar
        </Button3D>
      </div>
      <p className="mt-1 text-xs font-bold text-[#6B6B6B]">De 3 a 20 letras, números o _. Lo verán otros jugadores: no pongas tu nombre completo.</p>
      {error && (
        <p className="mt-1 text-sm font-extrabold text-[#EA2B2B]" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

/** Liga semanal: tabla de XP de la semana con zonas de ascenso y descenso. */
/** Resultado de la semana anterior (se muestra en cualquier pestaña) */
export function RolloverModal() {
  const { rollover, dismissRollover } = useLeague()
  return (
    <>
      {/* Resultado de la semana anterior */}
      <Modal open={!!rollover} onClose={dismissRollover}>
        {rollover && (
          <div className="text-center">
            <p className="text-6xl">{TIERS[rollover.new_tier].emoji}</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#4B4B4B]">
              {rollover.new_tier > rollover.old_tier
                ? `¡Subiste a la liga ${TIERS[rollover.new_tier].name}!`
                : rollover.new_tier < rollover.old_tier
                  ? `Bajaste a la liga ${TIERS[rollover.new_tier].name}`
                  : `Sigues en la liga ${TIERS[rollover.new_tier].name}`}
            </h2>
            <p className="mt-1 font-bold text-[#6B6B6B]">
              La semana pasada quedaste en el puesto {rollover.position} de {rollover.players}.
            </p>
            {!!rollover.gems && <p className="mt-3 text-xl font-extrabold text-[#1CB0F6]">+{rollover.gems} 💎</p>}
            <Button3D full className="mt-5" onClick={dismissRollover}>
              ¡A por esta semana!
            </Button3D>
          </div>
        )}
      </Modal>
    </>
  )
}

export function LeagueScreen() {
  const { enabled, user } = useAccount()
  const { profile, board, refresh } = useLeague()
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(false)

  // Actualizar al entrar y cada 30 s mientras se mira la tabla
  useEffect(() => {
    if (!user) return
    void refresh()
    const id = window.setInterval(() => void refresh(), 30_000)
    return () => window.clearInterval(id)
  }, [user, refresh])

  if (!enabled) return null

  if (!user)
    return (
      <div className="text-center">
        <Avatar size={120} slots={{}} className="mx-auto" />
        <h1 className="mt-3 text-2xl font-extrabold text-[#4B4B4B]">Liga semanal</h1>
        <p className="mx-auto mt-1 max-w-sm font-bold text-[#6B6B6B]">
          Compite cada semana por XP con otros jugadores. Los 3 primeros suben de liga: Bronce, Plata, Oro, Zafiro y Diamante.
        </p>
        <div className="mt-5 text-left">
          <AccountCard />
        </div>
      </div>
    )

  if (profile === undefined)
    return (
      <p className="py-10 text-center font-extrabold text-[#6B6B6B]" role="status">
        Cargando la liga…
      </p>
    )

  if (profile === null)
    return (
      <div>
        <div className="text-center">
          <p className="text-6xl">🥉</p>
          <h1 className="mt-2 text-2xl font-extrabold text-[#4B4B4B]">¡Entra a la liga!</h1>
          <p className="mt-1 font-bold text-[#6B6B6B]">Elige un apodo y empieza en la liga Bronce.</p>
        </div>
        <div className="mt-5 rounded-2xl border-2 border-[#E5E5E5] p-4">
          <NicknameForm />
        </div>
      </div>
    )

  const tier = TIERS[profile.tier]
  const rows = board ?? []
  const n = rows.length
  const meIdx = rows.findIndex((r) => r.is_me)
  const meIn = meIdx >= 0
  const myXp = meIn ? rows[meIdx].xp : 0
  // Cuánto falta para la zona de ascenso
  const toPromote = meIn && meIdx >= PROMOTE && rows[PROMOTE - 1] ? rows[PROMOTE - 1].xp - myXp + 1 : 0

  return (
    <div>
      {/* Cabecera de la liga */}
      <div className="rounded-3xl border-2 p-5 text-center" style={{ borderColor: tier.color, backgroundColor: tier.light }}>
        <div className="flex justify-center gap-2" aria-hidden>
          {TIERS.map((t, i) => (
            <span key={t.name} className={`text-3xl ${i === profile.tier ? 'scale-125' : 'opacity-30 grayscale'}`}>
              {t.emoji}
            </span>
          ))}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold" style={{ color: tier.color }}>
          Liga {tier.name}
        </h1>
        <p className="font-bold text-[#6B6B6B]">
          Termina en <span className="font-extrabold text-[#4B4B4B]">{timeToWeekEnd()}</span> · los {PROMOTE} primeros suben
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm font-extrabold text-[#6B6B6B]">
          Eres <span className="text-[#1899D6]">{profile.nickname}</span>
          <button onClick={() => setEditing(true)} className="ml-2 rounded-lg px-1.5 py-0.5 text-[#1899D6] hover:bg-[#DDF4FF]">
            cambiar
          </button>
        </p>
        <button
          onClick={async () => {
            setLoading(true)
            await refresh()
            setLoading(false)
          }}
          className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-extrabold text-[#1899D6] hover:bg-[#DDF4FF]"
          aria-label="Actualizar la tabla"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Actualizar
        </button>
      </div>

      {meIn && (
        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-2xl border-2 border-[#E5E5E5] p-3">
            <p className="text-2xl font-extrabold text-[#FF9600]">{myXp}</p>
            <p className="text-xs font-extrabold text-[#6B6B6B] uppercase">XP esta semana</p>
          </div>
          <div className="rounded-2xl border-2 border-[#E5E5E5] p-3">
            <p className="text-2xl font-extrabold text-[#1CB0F6]">#{meIdx + 1}</p>
            <p className="text-xs font-extrabold text-[#6B6B6B] uppercase">Tu puesto</p>
          </div>
          {toPromote > 0 && (
            <p className="col-span-2 rounded-2xl bg-[#F2FFE8] p-2 font-extrabold text-[#58A700]">
              Te faltan {toPromote} XP para la zona de ascenso ▲
            </p>
          )}
        </div>
      )}

      {!meIn && (
        <p className="mt-3 rounded-2xl bg-[#FFF5D6] p-3 text-center font-extrabold text-[#A07800]">
          Gana XP esta semana (una lección, un repaso o una partida) para aparecer en la tabla.
        </p>
      )}

      <ol className="mt-3 overflow-hidden rounded-2xl border-2 border-[#E5E5E5]">
        {rows.map((r, i) => {
          const pos = i + 1
          const up = pos <= PROMOTE && r.xp > 0
          const down = n >= DEMOTE_MIN_PLAYERS && pos > n - DEMOTE
          return (
            <motion.li
              key={r.nickname}
              layout
              className={`flex items-center gap-3 border-b-2 border-[#F0F0F0] px-3 py-2.5 last:border-b-0 ${
                r.is_me ? 'bg-[#DDF4FF]' : up ? 'bg-[#F2FFE8]' : down ? 'bg-[#FFF2F2]' : ''
              }`}
            >
              <span className={`w-7 text-center text-lg font-extrabold ${up ? 'text-[#58A700]' : down ? 'text-[#EA2B2B]' : 'text-[#6B6B6B]'}`}>
                {pos <= 3 ? ['🥇', '🥈', '🥉'][pos - 1] : pos}
              </span>
              <NickAvatar nick={r.nickname} />
              <span className={`flex-1 truncate font-extrabold ${r.is_me ? 'text-[#1899D6]' : 'text-[#4B4B4B]'}`}>
                {r.nickname}
                {r.is_me && ' (tú)'}
              </span>
              {up && <ArrowUp size={16} className="text-[#58A700]" aria-label="zona de ascenso" />}
              {down && <ArrowDown size={16} className="text-[#EA2B2B]" aria-label="zona de descenso" />}
              <span className="w-20 text-right font-extrabold text-[#4B4B4B]">{r.xp} XP</span>
            </motion.li>
          )
        })}
        {n === 0 && <li className="p-6 text-center font-bold text-[#6B6B6B]">Todavía nadie ha ganado XP esta semana. ¡Sé el primero!</li>}
      </ol>
      <p className="mt-2 text-center text-xs font-bold text-[#6B6B6B]">
        <span className="text-[#58A700]">▲</span> suben a la liga siguiente
        {n >= DEMOTE_MIN_PLAYERS && (
          <>
            {' '}
            · <span className="text-[#EA2B2B]">▼</span> bajan
          </>
        )}{' '}
        · la semana cierra el lunes a las 00:00 (UTC)
      </p>

      <Modal open={editing} onClose={() => setEditing(false)}>
        <h2 className="mb-3 text-center text-2xl font-extrabold text-[#4B4B4B]">Cambiar apodo</h2>
        <NicknameForm initial={profile.nickname} onDone={() => setEditing(false)} />
      </Modal>

    </div>
  )
}

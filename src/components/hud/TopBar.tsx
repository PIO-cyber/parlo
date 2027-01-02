import { AnimatePresence, motion } from 'framer-motion'
import { Bell, BellOff, ChevronDown, FlaskConical } from 'lucide-react'
import { useState } from 'react'
import { COURSES } from '../../data/course'
import { DEV_MODE } from '../../lib/devMode'
import { pushSupported } from '../../lib/push'
import { askNotificationPermission, notificationsSupported } from '../../lib/reminder'
import { useAccount } from '../../store/useAccount'
import { AD_FUERZA, adsLeft, COMBO_EVERY, GOALS, maxFuerza, planOf, REFILL_COST, useProgress, xpToday, priceOf } from '../../store/useProgress'
import { FuerzaBattery, fuerzaColor } from '../ui/FuerzaBattery'
import { Zavi } from '../zavi/Zavi'
import { Teo } from '../teo/Teo'
import { PlansCard } from '../ui/PlansCard'
import { KikoAd } from '../ui/KikoAd'
import { adsEnabled } from '../../lib/ads'
import type { CourseId } from '../../types'
import { Button3D } from '../ui/Button3D'
import { CourseFlag } from '../ui/CourseFlag'
import { Sticker } from '../ui/Sticker'
import { AnimatedNumber } from '../ui/AnimatedNumber'

type Panel = 'course' | 'hearts' | 'streak' | 'goal' | null

/** Anillo de progreso de la meta diaria. */
function GoalRing({ value, size = 30 }: { value: number; size?: number }) {
  const r = (size - 6) / 2
  const c = 2 * Math.PI * r
  const done = value >= 1
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E5E5E5" strokeWidth={5} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={done ? '#58CC02' : '#FFC800'}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={c}
        initial={false}
        animate={{ strokeDashoffset: c * (1 - Math.min(1, value)) }}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      {done && (
        <path d={`M${size * 0.32} ${size * 0.52} l${size * 0.12} ${size * 0.12} l${size * 0.24} -${size * 0.26}`} fill="none" stroke="#58CC02" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}

export function TopBar() {
  const { progress, setCourse, refillHearts, simulateStreakLoss, setDailyGoal, setReminder } = useProgress()
  const account = useAccount()
  const todayXp = xpToday(progress)
  const goalDone = todayXp >= progress.dailyGoal
  const [notifyError, setNotifyError] = useState<string | null>(null)
  const enableReminder = async (time: string) => {
    setNotifyError(null)
    if (!(await askNotificationPermission())) {
      setNotifyError('El navegador no dio permiso para notificaciones. Actívalo desde el candado junto a la dirección.')
      return
    }
    setReminder(time)
  }
  const [panel, setPanel] = useState<Panel>(null)
  const [ad, setAd] = useState(false)
  const course = COURSES[progress.course]
  const toggle = (p: Panel) => setPanel((cur) => (cur === p ? null : p))

  // Fuerza: máximo y recarga según el plan
  const plan = planOf(progress)
  const fMax = maxFuerza(progress)
  const unlimited = !!plan?.unlimited
  const regenMin = (plan?.regenMs ?? 15 * 60000) / 60000
  const fullIn = Math.max(1, Math.ceil(((fMax - progress.hearts) * regenMin)))

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#E5E5E5] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-1 px-3 py-2.5">
        <button
          onClick={() => toggle('course')}
          className="flex items-center gap-0.5 rounded-xl px-1 py-1.5 hover:bg-[#F7F7F7] sm:gap-1 sm:px-2"
          aria-label={`Curso: ${course.name}. Cambiar de curso`}
        >
          <CourseFlag course={course.id} size={30} decorative />
          <ChevronDown size={16} strokeWidth={3} className="text-[#6B6B6B]" />
        </button>

        <button
          onClick={() => toggle('goal')}
          className="flex items-center gap-1 rounded-xl p-1.5 hover:bg-[#F7F7F7]"
          aria-label={`Meta diaria: ${Math.min(todayXp, progress.dailyGoal)} de ${progress.dailyGoal} XP${goalDone ? ', cumplida' : ''}`}
          title="Meta diaria"
        >
          <GoalRing value={todayXp / progress.dailyGoal} />
          <span className={`text-sm font-extrabold ${goalDone ? 'text-[#58A700]' : 'text-[#6B6B6B]'}`} aria-hidden>
            {Math.min(todayXp, progress.dailyGoal)}/{progress.dailyGoal}
          </span>
        </button>

        <div className="flex items-center">
          <button
            onClick={() => toggle('streak')}
            className={`flex items-center gap-1 rounded-xl px-1 sm:px-2 py-1.5 font-extrabold hover:bg-[#F7F7F7] ${
              progress.streak > 0 ? 'text-[#FF9600]' : 'text-[#6B6B6B]'
            }`}
            title="Racha"
            aria-label={`Racha: ${progress.streak} ${progress.streak === 1 ? 'día' : 'días'}`}
          >
            <Sticker e="🔥" size={26} anim={progress.streak > 0 ? 'flicker' : undefined} className={progress.streak > 0 ? '' : 'opacity-40 grayscale'} />
            <AnimatedNumber value={progress.streak} />
          </button>
          {DEV_MODE && (
            <button
              onClick={simulateStreakLoss}
              title="Prueba: simular racha perdida"
              aria-label="Prueba: simular racha perdida"
              className="rounded-lg p-1 text-[#6B6B6B] hover:bg-[#FFF3E0] hover:text-[#FF9600]"
            >
              <FlaskConical size={14} strokeWidth={2.5} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 rounded-xl px-1 sm:px-2 py-1.5 font-extrabold text-[#1CB0F6]" title="Gemas" role="img" aria-label={`Gemas: ${progress.gems}`}>
          <Sticker e="💎" size={24} />
          <AnimatedNumber value={progress.gems} />
        </div>

        <div className="hidden items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-[#E5A500] sm:flex" title="XP total" role="img" aria-label={`XP total: ${progress.xp}`}>
          <Sticker e="⚡" size={24} />
          <AnimatedNumber value={progress.xp} />
        </div>

        <button
          onClick={() => toggle('hearts')}
          className="flex items-center gap-1 rounded-xl px-1 sm:px-2 py-1.5 font-extrabold hover:bg-[#F7F7F7]"
          style={{ color: unlimited ? '#1CB0F6' : fuerzaColor(progress.hearts, fMax) }}
          title="Fuerza"
          aria-label={unlimited ? 'Fuerza ilimitada' : `Fuerza: ${progress.hearts} de ${fMax}`}
        >
          <FuerzaBattery value={progress.hearts} max={fMax} unlimited={unlimited} size={20} className={!unlimited && progress.hearts <= 4 ? 'animate-pulse' : ''} />
          {unlimited ? <span>∞</span> : <AnimatedNumber value={progress.hearts} />}
        </button>
      </div>

      <AnimatePresence>
        {panel && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b-2 border-[#E5E5E5] bg-white shadow-sm"
          >
            <div className="mx-auto max-w-xl px-4 py-4">
              {panel === 'course' && (
                <div>
                  <p className="mb-3 text-sm font-extrabold uppercase text-[#6B6B6B]">Mis cursos</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(COURSES) as CourseId[]).map((id) => {
                      const c = COURSES[id]
                      const active = id === progress.course
                      return (
                        <button
                          key={id}
                          onClick={() => {
                            setCourse(id)
                            setPanel(null)
                          }}
                          className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 p-3 text-left font-extrabold ${
                            active ? 'border-[#84D8FF] bg-[#DDF4FF] text-[#1899D6]' : 'border-[#E5E5E5] text-[#4B4B4B] hover:bg-[#F7F7F7]'
                          }`}
                        >
                          <CourseFlag course={id} size={36} decorative />
                          {c.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {panel === 'goal' && (
                <div>
                  <div className="flex items-center gap-4">
                    <GoalRing value={todayXp / progress.dailyGoal} size={56} />
                    <div>
                      <p className="text-xl font-extrabold text-[#4B4B4B]">
                        {goalDone ? '¡Meta de hoy cumplida! 🎉' : `${todayXp} / ${progress.dailyGoal} XP hoy`}
                      </p>
                      <p className="font-bold text-[#6B6B6B]">
                        {goalDone ? 'Vuelve mañana para mantener tu racha.' : 'Cada lección suma 10 o 15 XP.'}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 mb-2 text-sm font-extrabold uppercase text-[#6B6B6B]">Meta diaria</p>
                  <div className="grid grid-cols-3 gap-2">
                    {GOALS.map((g) => (
                      <button
                        key={g.xp}
                        onClick={() => setDailyGoal(g.xp)}
                        aria-pressed={progress.dailyGoal === g.xp}
                        className={`rounded-xl border-2 border-b-4 px-2 py-2 text-sm font-extrabold ${
                          progress.dailyGoal === g.xp ? 'border-[#84D8FF] bg-[#DDF4FF] text-[#1899D6]' : 'border-[#E5E5E5] text-[#6B6B6B]'
                        }`}
                      >
                        {g.minutes} min
                        <span className="block text-xs">{g.xp} XP</span>
                      </button>
                    ))}
                  </div>
                  {notificationsSupported() && (
                    <>
                      <p className="mt-4 mb-2 text-sm font-extrabold uppercase text-[#6B6B6B]">Recordatorio</p>
                      {progress.reminder ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <Bell size={20} className="text-[#58CC02]" />
                          <span className="font-bold text-[#4B4B4B]">Cada día a las</span>
                          <input
                            type="time"
                            value={progress.reminder}
                            onChange={(e) => e.target.value && setReminder(e.target.value)}
                            className="rounded-xl border-2 border-[#E5E5E5] px-2 py-1 font-extrabold text-[#4B4B4B]"
                            aria-label="Hora del recordatorio"
                          />
                          <button onClick={() => setReminder(null)} className="flex items-center gap-1 rounded-xl px-2 py-1 text-sm font-extrabold text-[#6B6B6B] hover:bg-[#F7F7F7]">
                            <BellOff size={16} /> Quitar
                          </button>
                        </div>
                      ) : (
                        <Button3D variant="secondary" size="sm" onClick={() => void enableReminder('19:00')} className="inline-flex items-center gap-2">
                          <Bell size={16} /> Avisarme cada día
                        </Button3D>
                      )}
                      <p className="mt-2 text-xs font-bold text-[#6B6B6B]">
                        Te avisa si aún no cumpliste la meta.{' '}
                        {account.user && pushSupported()
                          ? 'Te llega aunque la app esté cerrada.'
                          : account.enabled
                            ? 'Ahora solo llega con la app abierta. Crea una cuenta para recibir el recordatorio con la app cerrada.'
                            : 'Funciona mientras la app esté abierta, aunque sea en otra pestaña.'}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#6B6B6B]">
                        📱 En iPhone solo funciona si instalas la app: Compartir → «Añadir a pantalla de inicio».
                      </p>
                      {notifyError && <p className="mt-2 text-sm font-bold text-[#EA2B2B]">{notifyError}</p>}
                    </>
                  )}
                </div>
              )}

              {panel === 'streak' && (
                <div className="flex items-center gap-4">
                  <Sticker e="🔥" size={56} anim={progress.streak ? 'flicker' : undefined} className={progress.streak ? '' : 'opacity-40 grayscale'} />
                  <div>
                    <p className="text-xl font-extrabold text-[#4B4B4B]">
                      {progress.streak} {progress.streak === 1 ? 'día' : 'días'} de racha
                    </p>
                    <p className="font-bold text-[#6B6B6B]">
                      {progress.repair.active
                        ? `Perdiste una racha de ${progress.lostStreak} ${progress.lostStreak === 1 ? 'día' : 'días'}. ¡Recupérala con el evento de rescate!`
                        : 'Completa una lección cada día para mantenerla.'}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#6B6B6B]">
                      Mejor racha: {progress.bestStreak} · Protectores: {'🧊'.repeat(progress.freezes) || 'ninguno'} (en Logros)
                    </p>
                  </div>
                </div>
              )}

              {panel === 'hearts' && (
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <FuerzaBattery value={progress.hearts} max={fMax} unlimited={unlimited} size={44} />
                    <div>
                      <p className="text-2xl font-extrabold" style={{ color: unlimited ? '#1CB0F6' : fuerzaColor(progress.hearts, fMax) }}>
                        {unlimited ? '∞' : `${progress.hearts}/${fMax}`}
                      </p>
                      <p className="text-xs font-extrabold uppercase text-[#6B6B6B]">Fuerza{plan ? ` · plan ${plan.name}` : ''}</p>
                    </div>
                    <div className="ml-auto flex items-end">
                      <Zavi size={52} outfit={progress.equippedOutfit} pose={unlimited || progress.hearts > fMax / 2 ? 'happy' : progress.hearts > fMax / 5 ? 'idle' : 'sad'} />
                      <Teo size={56} outfit={progress.equippedOutfit} pose={unlimited || progress.hearts > fMax / 2 ? 'happy' : progress.hearts > fMax / 5 ? 'idle' : 'sad'} className="-ml-2" />
                    </div>
                  </div>
                  <p className="mb-3 font-bold text-[#6B6B6B]">
                    {unlimited
                      ? '¡Con Diamante ningún ejercicio gasta fuerza!'
                      : `Cada ejercicio gasta 1. Con ${COMBO_EVERY} aciertos seguidos recuperas de 1 a 4. `}
                    {!unlimited &&
                      (progress.hearts >= fMax ? '¡Kiko, Zavi y Teo están a tope! (Teo no lo parece, pero sí)' : `Se recarga sola: +1 cada ${regenMin} min (llena en unos ${fullIn} min).`)}
                  </p>
                  {!unlimited && progress.hearts < fMax && (
                    <Button3D
                      variant="blue"
                      size="sm"
                      disabled={progress.gems < priceOf(progress, REFILL_COST)}
                      onClick={() => refillHearts(true)}
                    >
                      Recargar fuerza por {priceOf(progress, REFILL_COST)} 💎
                    </Button3D>
                  )}
                  {adsEnabled && !unlimited && progress.hearts < fMax && adsLeft(progress) > 0 && (
                    <Button3D variant="gold" size="sm" className="mt-2" onClick={() => setAd(true)}>
                      ▶ Ver anuncio de Kiko: +{AD_FUERZA} ⚡ gratis ({adsLeft(progress)} hoy)
                    </Button3D>
                  )}
                  <KikoAd open={ad} onClose={() => setAd(false)} />
                  <div className="mt-4 border-t-2 border-[#E5E5E5] pt-3">
                    <p className="mb-2 font-extrabold text-[#4B4B4B]">Planes de fuerza</p>
                    <PlansCard />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

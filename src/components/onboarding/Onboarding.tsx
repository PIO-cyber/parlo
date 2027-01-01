import { AnimatePresence, motion } from 'framer-motion'
import { Sticker } from '../ui/Sticker'
import { ArrowLeft } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { COURSES, LEVEL_LABEL, loadCourse } from '../../data/course'
import { askNotificationPermission, notificationsSupported } from '../../lib/reminder'
import { sounds } from '../../lib/sounds'
import { GOALS, useProgress } from '../../store/useProgress'
import type { CourseId, LevelId } from '../../types'
import { useAccount } from '../../store/useAccount'
import { AccountCard } from '../account/AccountCard'
import { Button3D } from '../ui/Button3D'
import { CourseFlag } from '../ui/CourseFlag'
import { ProgressBar } from '../ui/ProgressBar'
import { Zavi } from '../zavi/Zavi'
import { Pabli } from '../pabli/Pabli'
import { Avatar } from '../wardrobe/Avatar'

const LEVEL_INFO: Record<LevelId, { emoji: string; text: string }> = {
  beginner: { emoji: '🌱', text: 'Empiezo desde cero' },
  intermediate: { emoji: '🚀', text: 'Ya sé lo básico' },
  advanced: { emoji: '👑', text: 'Quiero un reto' },
}

function Option({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={() => {
        sounds.click()
        onClick()
      }}
      aria-pressed={selected}
      className={`flex w-full items-center gap-4 rounded-2xl border-2 border-b-4 p-4 text-left transition-colors ${
        selected ? 'border-[#84D8FF] bg-[#DDF4FF]' : 'border-[#E5E5E5] hover:bg-[#F7F7F7]'
      }`}
    >
      {children}
    </button>
  )
}

/** Bienvenida para quien entra por primera vez: curso, nivel y meta diaria. */
export function Onboarding() {
  const { finishOnboarding, setReminder } = useProgress()
  const { enabled, user } = useAccount()
  const [login, setLogin] = useState(false)
  const [remind, setRemind] = useState(false)
  const [remindAt, setRemindAt] = useState('19:00')
  const [step, setStep] = useState(0)
  const [course, setCourse] = useState<CourseId | null>(null)
  const [level, setLevel] = useState<LevelId | null>(null)
  const [goal, setGoal] = useState<number | null>(null)

  const bubbles = [
    '¡Hola! Soy Kiko 🦊. Estos son mis amigos Zavi 🦜 y Pabli 🦉 (sí, siempre tiene esa cara de aburrido). ¿Qué quieres aprender?',
    course ? COURSES[course].levelQuestion : '¿Cuánto sabes ya?',
    '¿Cuánto tiempo quieres practicar cada día?',
  ]
  const [starting, setStarting] = useState(false)
  const canNext = [course, level, goal][step] !== null && !starting

  const next = () => {
    if (step < 2) return setStep(step + 1)
    if (!course || !level || !goal) return
    // El permiso se pide aquí, con el toque del usuario; si lo niega, se sigue sin recordatorio
    if (remind) void askNotificationPermission().then((ok) => ok && setReminder(remindAt))
    // Las lecciones del curso tienen que estar cargadas para marcar los niveles anteriores
    setStarting(true)
    loadCourse(course)
      .then(() => finishOnboarding({ course, level, dailyGoal: goal }))
      .catch(() => setStarting(false))
  }

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-white">
      <div className="mx-auto flex w-full max-w-xl items-center gap-4 px-4 pt-5">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className={`text-[#6B6B6B] hover:text-[#4B4B4B] ${step === 0 ? 'invisible' : ''}`}
          aria-label="Atrás"
        >
          <ArrowLeft size={26} strokeWidth={3} />
        </button>
        <ProgressBar value={(step + 1) / 3} color="#58CC02" />
      </div>

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl px-4 py-6">
          <div className="mb-6 flex items-end gap-3">
            <div className="flex shrink-0 items-end">
              <Avatar size={96} slots={{}} pose="wave" />
              <Zavi size={46} pose={step === 0 ? 'happy' : 'idle'} className="-ml-4" />
              <Pabli size={52} className="-ml-3" />
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={step}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="relative mb-6 rounded-2xl border-2 border-[#E5E5E5] px-4 py-3 text-lg font-extrabold text-[#4B4B4B]"
              >
                {bubbles[step]}
              </motion.p>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
              className="grid gap-3"
            >
              {step === 0 &&
                (Object.keys(COURSES) as CourseId[]).map((id) => (
                  <Option key={id} selected={course === id} onClick={() => setCourse(id)}>
                    <CourseFlag course={id} size={44} decorative />
                    <span>
                      <span className="block text-lg font-extrabold text-[#4B4B4B]">{COURSES[id].name}</span>
                      <span className="block text-sm font-bold text-[#6B6B6B]">{COURSES[id].info}</span>
                    </span>
                  </Option>
                ))}

              {step === 1 &&
                (Object.keys(LEVEL_INFO) as LevelId[]).map((id) => (
                  <Option key={id} selected={level === id} onClick={() => setLevel(id)}>
                    <span className="text-3xl" aria-hidden>
                      <Sticker e={LEVEL_INFO[id].emoji} size={36} />
                    </span>
                    <span>
                      <span className="block text-lg font-extrabold text-[#4B4B4B]">{LEVEL_LABEL[id]}</span>
                      <span className="block text-sm font-bold text-[#6B6B6B]">{LEVEL_INFO[id].text}</span>
                    </span>
                  </Option>
                ))}

              {step === 2 &&
                GOALS.map((g) => (
                  <Option key={g.xp} selected={goal === g.xp} onClick={() => setGoal(g.xp)}>
                    <span className="flex-1 text-lg font-extrabold text-[#4B4B4B]">{g.minutes} min al día</span>
                    <span className="text-sm font-bold text-[#6B6B6B]">
                      {g.label} · {g.xp} XP
                    </span>
                  </Option>
                ))}
              {step === 0 && enabled && !user && (
                <div className="mt-2 text-center">
                  {login ? (
                    <div className="text-left">
                      <AccountCard />
                    </div>
                  ) : (
                    <button onClick={() => setLogin(true)} className="rounded-xl px-3 py-2 font-extrabold text-[#1899D6] hover:bg-[#DDF4FF]">
                      Ya tengo una cuenta
                    </button>
                  )}
                </div>
              )}
              {step === 0 && user && (
                <p className="mt-2 text-center text-sm font-bold text-[#6B6B6B]">
                  Entraste como {user.email}. Tu cuenta todavía no tiene progreso: elige un curso para empezar.
                </p>
              )}
              {step === 1 && (
                <p className="text-center text-sm font-bold text-[#6B6B6B]">Puedes cambiar de nivel cuando quieras: todo es gratis.</p>
              )}
              {step === 2 && notificationsSupported() && (
                <label className="flex items-center gap-3 rounded-2xl border-2 border-[#E5E5E5] p-4 font-extrabold text-[#4B4B4B]">
                  <input type="checkbox" checked={remind} onChange={(e) => setRemind(e.target.checked)} className="h-5 w-5 accent-[#58CC02]" />
                  <span className="flex-1">🔔 Recuérdame practicar cada día a las</span>
                  <input
                    type="time"
                    value={remindAt}
                    onChange={(e) => e.target.value && setRemindAt(e.target.value)}
                    className="rounded-xl border-2 border-[#E5E5E5] px-2 py-1 font-extrabold"
                    aria-label="Hora del recordatorio"
                  />
                </label>
              )}
              {step === 2 && (
                <p className="text-center text-sm font-bold text-[#6B6B6B]">
                  Puedes cambiar la meta desde el anillo de arriba. Para no perder tu progreso, crea una cuenta en Logros.
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <div className="border-t-2 border-[#E5E5E5]">
        <div className="mx-auto max-w-xl px-4 py-5">
          <Button3D full disabled={!canNext} onClick={next}>
            {step < 2 ? 'Continuar' : '¡Empezar!'}
          </Button3D>
        </div>
      </div>
    </div>
  )
}

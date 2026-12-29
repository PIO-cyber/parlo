import { motion } from 'framer-motion'
import { Sticker, StickerText } from '../ui/Sticker'
import { useMemo } from 'react'
import { COURSES, isCourseLoaded } from '../../data/course'
import { learnedWordCount } from '../../lib/hints'
import { dayKey, useProgress } from '../../store/useProgress'

const WEEKDAY = ['D', 'L', 'M', 'X', 'J', 'V', 'S']

/** Días hacia atrás desde hoy (el último es hoy). */
function lastDays(n: number): Date[] {
  const out: Date[] = []
  const now = new Date()
  for (let i = n - 1; i >= 0; i--) out.push(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i))
  return out
}

/** Estadísticas: XP de la semana, calendario de práctica y números del curso. */
export function StatsCard() {
  const { progress } = useProgress()
  // El XP de hoy cuenta aunque se ganara antes de que existiera el registro diario
  const history = { ...progress.history, [progress.today.day]: Math.max(progress.history?.[progress.today.day] ?? 0, progress.today.xp) }
  const week = lastDays(7).map((d) => ({ d, xp: history[dayKey(d)] ?? 0 }))
  const max = Math.max(progress.dailyGoal, ...week.map((w) => w.xp))
  const weekXp = week.reduce((n, w) => n + w.xp, 0)
  const month = lastDays(28)
  const practiced = month.filter((d) => (history[dayKey(d)] ?? 0) > 0).length
  const words = useMemo(
    () => (isCourseLoaded(progress.course) ? learnedWordCount(progress.course, progress.completed) : 0),
    [progress.course, progress.completed],
  )
  const perfectPct = progress.stats.lessons ? Math.round((progress.stats.perfect / progress.stats.lessons) * 100) : 0

  const tiles = [
    { emoji: '⚡', label: 'XP total', value: progress.xp },
    { emoji: '🔥', label: 'Mejor racha', value: progress.bestStreak },
    { emoji: '📚', label: 'Lecciones', value: progress.stats.lessons },
    { emoji: '🎯', label: 'Sin errores', value: `${perfectPct}%` },
    { emoji: '💬', label: `Palabras de ${COURSES[progress.course].name}`, value: words },
    { emoji: '📖', label: 'Historias', value: progress.storiesDone?.length ?? 0 },
  ]

  return (
    <div className="mb-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-xl font-extrabold text-[#4B4B4B]"><StickerText text="📊 Tu progreso" size={26} /></h2>
        <span className="text-sm font-bold text-[#6B6B6B]">{weekXp} XP esta semana</span>
      </div>

      {/* XP de los últimos 7 días */}
      <div className="relative mb-4 rounded-3xl border-2 border-[#E5E5E5] p-4">
        {weekXp === 0 && (
          <p className="pointer-events-none absolute inset-x-4 top-10 text-center text-sm font-extrabold text-[#AFAFAF]">
            Aún no hay XP esta semana. ¡Haz una lección y aparece tu primera barra! 🌱
          </p>
        )}
        <div className="flex h-32 items-end gap-2" role="img" aria-label={`XP de los últimos 7 días: ${week.map((w) => w.xp).join(', ')}`}>
          {week.map((w, i) => {
            const goal = w.xp >= progress.dailyGoal
            return (
              <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1">
                <span className="text-[10px] font-extrabold text-[#6B6B6B]">{w.xp || ''}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(4, (w.xp / max) * 96)}px` }}
                  className="w-full rounded-t-lg"
                  style={{ backgroundColor: w.xp === 0 ? '#E5E5E5' : goal ? '#58CC02' : '#FFC800' }}
                />
                <span className={`text-xs font-extrabold ${i === 6 ? 'text-[#1CB0F6]' : 'text-[#6B6B6B]'}`}>{WEEKDAY[w.d.getDay()]}</span>
              </div>
            )
          })}
        </div>
        <p className="mt-2 text-center text-xs font-bold text-[#6B6B6B]">Verde: meta cumplida · Amarillo: practicaste un poco</p>
      </div>

      {/* Calendario de 4 semanas */}
      <div className="mb-4 rounded-3xl border-2 border-[#E5E5E5] p-4">
        <p className="mb-2 font-extrabold text-[#4B4B4B]">
          Practicaste {practiced} de los últimos 28 días
        </p>
        <div className="grid grid-cols-7 gap-1.5">
          {month.map((d) => {
            const xp = history[dayKey(d)] ?? 0
            const today = dayKey(d) === dayKey()
            return (
              <div
                key={dayKey(d)}
                title={`${d.getDate()}/${d.getMonth() + 1}: ${xp} XP`}
                className={`flex aspect-square items-center justify-center rounded-lg text-xs font-extrabold ${today ? 'ring-2 ring-[#1CB0F6]' : ''}`}
                style={{ backgroundColor: xp >= progress.dailyGoal ? '#FF9600' : xp > 0 ? '#FFD9A8' : '#F0F0F0', color: xp > 0 ? 'white' : '#AFAFAF' }}
              >
                {xp > 0 ? <Sticker e="🔥" size={18} /> : d.getDate()}
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tiles.map((t, i) => (
          <motion.div key={t.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 8) * 0.05, type: 'spring', stiffness: 260, damping: 22 }} className="rounded-2xl border-2 border-[#E5E5E5] p-3">
            <p className="text-2xl font-extrabold text-[#4B4B4B]">
              <span aria-hidden><Sticker e={t.emoji} size={26} /></span> {t.value}
            </p>
            <p className="text-xs font-bold text-[#6B6B6B]">{t.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

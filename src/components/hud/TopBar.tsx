import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Flame, FlaskConical, Gem, Heart, Zap } from 'lucide-react'
import { useState } from 'react'
import { COURSES } from '../../data/course'
import { HEART_REGEN_MS, MAX_HEARTS, REFILL_COST, useProgress } from '../../store/useProgress'
import type { CourseId } from '../../types'
import { Button3D } from '../ui/Button3D'
import { CourseFlag } from '../ui/CourseFlag'

type Panel = 'course' | 'hearts' | 'streak' | null

export function TopBar() {
  const { progress, setCourse, refillHearts, simulateStreakLoss } = useProgress()
  const [panel, setPanel] = useState<Panel>(null)
  const course = COURSES[progress.course]
  const toggle = (p: Panel) => setPanel((cur) => (cur === p ? null : p))

  const minutesToNext =
    progress.hearts < MAX_HEARTS
      ? Math.max(1, Math.ceil((progress.heartsUpdatedAt + HEART_REGEN_MS - Date.now()) / 60000))
      : 0

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#E5E5E5] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-1 px-3 py-2.5">
        <button
          onClick={() => toggle('course')}
          className="flex items-center gap-1 rounded-xl px-2 py-1.5 hover:bg-[#F7F7F7]"
          aria-label="Cambiar de curso"
        >
          <CourseFlag course={course.id} size={30} />
          <ChevronDown size={16} strokeWidth={3} className="text-[#AFAFAF]" />
        </button>

        <div className="flex items-center">
          <button
            onClick={() => toggle('streak')}
            className={`flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold hover:bg-[#F7F7F7] ${
              progress.streak > 0 ? 'text-[#FF9600]' : 'text-[#AFAFAF]'
            }`}
            title="Racha"
          >
            <Flame size={24} fill={progress.streak > 0 ? '#FF9600' : 'none'} strokeWidth={2.5} />
            {progress.streak}
          </button>
          <button
            onClick={simulateStreakLoss}
            title="Prueba: simular racha perdida"
            className="rounded-lg p-1 text-[#CFCFCF] hover:bg-[#FFF3E0] hover:text-[#FF9600]"
          >
            <FlaskConical size={14} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-[#1CB0F6]" title="Gemas">
          <Gem size={22} fill="#1CB0F6" fillOpacity={0.25} strokeWidth={2.5} />
          {progress.gems}
        </div>

        <div className="flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-[#FFC800]" title="XP total">
          <Zap size={22} fill="#FFC800" strokeWidth={2.5} />
          {progress.xp}
        </div>

        <button
          onClick={() => toggle('hearts')}
          className="flex items-center gap-1 rounded-xl px-2 py-1.5 font-extrabold text-[#FF4B4B] hover:bg-[#F7F7F7]"
          title="Vidas"
        >
          <Heart size={24} fill="#FF4B4B" strokeWidth={2.5} />
          {progress.hearts}
        </button>
      </div>

      <AnimatePresence>
        {panel && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-0 right-0 top-full border-b-2 border-[#E5E5E5] bg-white shadow-sm"
          >
            <div className="mx-auto max-w-xl px-4 py-4">
              {panel === 'course' && (
                <div>
                  <p className="mb-3 text-sm font-extrabold uppercase text-[#AFAFAF]">Mis cursos</p>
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
                          <CourseFlag course={id} size={36} />
                          {c.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {panel === 'streak' && (
                <div className="flex items-center gap-4">
                  <Flame size={48} className={progress.streak ? 'text-[#FF9600]' : 'text-[#E5E5E5]'} fill="currentColor" />
                  <div>
                    <p className="text-xl font-extrabold text-[#4B4B4B]">
                      {progress.streak} {progress.streak === 1 ? 'día' : 'días'} de racha
                    </p>
                    <p className="font-bold text-[#777]">
                      {progress.repair.active
                        ? `Perdiste una racha de ${progress.lostStreak} ${progress.lostStreak === 1 ? 'día' : 'días'}. ¡Recupérala con el evento de rescate!`
                        : 'Completa una lección cada día para mantenerla.'}
                    </p>
                  </div>
                </div>
              )}

              {panel === 'hearts' && (
                <div>
                  <div className="mb-3 flex gap-1">
                    {Array.from({ length: MAX_HEARTS }).map((_, i) => (
                      <Heart
                        key={i}
                        size={32}
                        className={i < progress.hearts ? 'text-[#FF4B4B]' : 'text-[#E5E5E5]'}
                        fill="currentColor"
                      />
                    ))}
                  </div>
                  <p className="mb-3 font-bold text-[#777]">
                    {progress.hearts >= MAX_HEARTS
                      ? '¡Tienes todas tus vidas!'
                      : `Próxima vida en ${minutesToNext} min. Pierdes una vida por cada error.`}
                  </p>
                  {progress.hearts < MAX_HEARTS && (
                    <Button3D
                      variant="blue"
                      size="sm"
                      disabled={progress.gems < REFILL_COST}
                      onClick={() => refillHearts(true)}
                    >
                      Recargar por {REFILL_COST} 💎
                    </Button3D>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

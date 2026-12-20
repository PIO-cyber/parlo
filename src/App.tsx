import { motion } from 'framer-motion'
import { Home, Shirt, Video } from 'lucide-react'
import { useCallback, useState } from 'react'
import { VideoCall } from './components/call/VideoCall'
import { DevTools } from './components/dev/DevTools'
import { StreakRepairBanner } from './components/events/StreakRepairBanner'
import { TopBar } from './components/hud/TopBar'
import { LessonScreen } from './components/lesson/LessonScreen'
import { LevelSelector } from './components/map/LevelSelector'
import { PathMap } from './components/map/PathMap'
import { Wardrobe } from './components/wardrobe/Wardrobe'
import { CourseFlag } from './components/ui/CourseFlag'
import { allLessons, COURSES } from './data/course'
import { useProgress } from './store/useProgress'
import type { Lesson, LevelId, Unit } from './types'

type Tab = 'learn' | 'wardrobe' | 'call'

const TABS: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'learn', label: 'Aprender', icon: Home },
  { id: 'wardrobe', label: 'Armario', icon: Shirt },
  { id: 'call', label: 'Videollamada', icon: Video },
]

export default function App() {
  const { progress } = useProgress()
  const course = COURSES[progress.course]
  const [tab, setTab] = useState<Tab>('learn')
  const [level, setLevel] = useState<LevelId>('beginner')
  const [scrollRequest, setScrollRequest] = useState<{ level: LevelId; n: number } | null>(null)
  const [active, setActive] = useState<{ lesson: Lesson; unit: Unit } | null>(null)
  // Nivel de la primera lección pendiente: es el que se propone en la videollamada
  const nextLessonId = allLessons(course.id).find((l) => !progress.completed[l.id])?.id
  const currentLevel: LevelId = course.units.find((u) => u.lessons.some((l) => l.id === nextLessonId))?.level ?? 'advanced'

  const goToLevel = useCallback((l: LevelId) => {
    setTab('learn')
    setLevel(l)
    // espera a que el mapa esté montado antes de desplazar
    window.setTimeout(() => setScrollRequest((r) => ({ level: l, n: (r?.n ?? 0) + 1 })), 50)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <TopBar />

      <main className="mx-auto max-w-xl px-4 pt-6 pb-32">
        {tab === 'learn' && (
          <>
            <StreakRepairBanner />
            <div className="mb-2 flex items-baseline justify-between">
              <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[#4B4B4B]">
                <CourseFlag course={course.id} /> {course.name}
              </h1>
              <span className="text-sm font-bold text-[#AFAFAF]">
                {course.units.flatMap((u) => u.lessons).filter((l) => progress.completed[l.id]).length}/
                {course.units.flatMap((u) => u.lessons).length} lecciones
              </span>
            </div>
            <LevelSelector current={level} onSelect={goToLevel} />
            <PathMap scrollRequest={scrollRequest} onVisibleLevel={setLevel} onStart={(lesson, unit) => setActive({ lesson, unit })} />
          </>
        )}
        {tab === 'wardrobe' && <Wardrobe />}
        {tab === 'call' && <VideoCall key={course.id} defaultLevel={currentLevel} />}

        <DevTools onJumpAdvanced={() => goToLevel('advanced')} />
      </main>

      {/* Navegación inferior */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#E5E5E5] bg-white">
        <div className="mx-auto grid max-w-xl grid-cols-3">
          {TABS.map(({ id, label, icon: Icon }) => {
            const on = tab === id
            return (
              <button
                key={id}
                onClick={() => {
                  setTab(id)
                  window.scrollTo({ top: 0 })
                }}
                className="relative flex flex-col items-center gap-0.5 py-2.5"
              >
                {on && <motion.span layoutId="tab-pill" className="absolute inset-x-4 inset-y-1.5 rounded-2xl border-2 border-[#84D8FF] bg-[#DDF4FF]" />}
                <Icon size={26} strokeWidth={2.5} className={`relative ${on ? 'text-[#1CB0F6]' : 'text-[#AFAFAF]'}`} />
                <span className={`relative text-xs font-extrabold ${on ? 'text-[#1CB0F6]' : 'text-[#AFAFAF]'}`}>{label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Botón flotante de videollamada */}
      {tab === 'learn' && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          onClick={() => setTab('call')}
          className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border-b-4 border-[#A568CC] bg-[#CE82FF] text-white shadow-lg sm:right-[calc(50%-18rem)]"
          aria-label="Videollamada con IA"
          title="Videollamada con IA"
        >
          <Video size={26} />
        </motion.button>
      )}

      {active && <LessonScreen key={active.lesson.id} lesson={active.lesson} unit={active.unit} onExit={() => setActive(null)} />}
    </div>
  )
}

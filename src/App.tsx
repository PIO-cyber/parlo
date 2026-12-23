import { useAccount } from './store/useAccount'
import { Avatar } from './components/wardrobe/Avatar'
import { ConflictModal } from './components/account/ConflictModal'
import { LeagueBanner } from './components/league/LeagueBanner'
import { LeagueScreen, RolloverModal } from './components/league/LeagueScreen'
import { motion } from 'framer-motion'
import { Home, Shield, Shirt, Smartphone, Trophy, Video } from 'lucide-react'
import { useCallback, useState } from 'react'
import { GameScreen, type SavedGame } from './components/chess/GameScreen'
import { KikoCard } from './components/chess/KikoCard'
import { VideoCall } from './components/call/VideoCall'
import { DevTools } from './components/dev/DevTools'
import { FreezeNotice } from './components/events/FreezeNotice'
import { SeasonBanner } from './components/events/SeasonBanner'
import { StreakRepairBanner } from './components/events/StreakRepairBanner'
import { AchievementToast } from './components/goals/AchievementToast'
import { GoalsScreen } from './components/goals/GoalsScreen'
import { TopBar } from './components/hud/TopBar'
import { LessonScreen } from './components/lesson/LessonScreen'
import { LevelSelector } from './components/map/LevelSelector'
import { PathMap } from './components/map/PathMap'
import { Onboarding } from './components/onboarding/Onboarding'
import { Button3D } from './components/ui/Button3D'
import { CourseFlag } from './components/ui/CourseFlag'
import { Modal } from './components/ui/Modal'
import { Wardrobe } from './components/wardrobe/Wardrobe'
import { SCENARIOS } from './data/chessGames'
import { allLessons, COURSES, findExercise } from './data/course'
import { useDailyReminder } from './hooks/useDailyReminder'
import { DEV_MODE } from './lib/devMode'
import { shuffle } from './lib/matching'
import { HEART_REGEN_MS, REFILL_COST, useProgress } from './store/useProgress'
import type { Course, Exercise, Lesson, LevelId, Progress, Unit } from './types'

type Tab = 'learn' | 'league' | 'goals' | 'wardrobe' | 'call'

const TABS: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'learn', label: 'Aprender', icon: Home },
  { id: 'league', label: 'Liga', icon: Shield },
  { id: 'goals', label: 'Logros', icon: Trophy },
  { id: 'wardrobe', label: 'Armario', icon: Shirt },
  { id: 'call', label: 'Llamada', icon: Video },
]

const REVIEW_SIZE = 5
const REVIEW_UNIT: Unit = { level: 'beginner', title: 'Repaso', subtitle: '', color: '#FF9600', shadow: '#CC7700', lessons: [] }

/** Lección de repaso: primero tus errores; si no hay suficientes, ejercicios de lecciones ya hechas. */
function buildReview(course: Course, p: Progress): Lesson {
  const fromMistakes = p.mistakes
    .filter((id) => id.startsWith(`${course.id}-`))
    .map(findExercise)
    .filter((e): e is Exercise => Boolean(e))
  const done = course.units.flatMap((u) => u.lessons).filter((l) => p.completed[l.id])
  const pool = (done.length ? done : [course.units[0].lessons[0]]).flatMap((l) => l.exercises)
  const extra = shuffle(pool.filter((e) => !fromMistakes.includes(e)))
  return { id: `${course.id}-review`, title: 'Repaso', emoji: '🔁', exercises: [...fromMistakes, ...extra].slice(0, REVIEW_SIZE) }
}

export default function App() {
  const { progress, refillHearts } = useProgress()
  const account = useAccount()
  // La liga solo aparece si la app tiene cuentas configuradas
  const tabs = account.enabled ? TABS : TABS.filter((t) => t.id !== 'league')
  const course = COURSES[progress.course]
  const [tab, setTab] = useState<Tab>('learn')
  const [level, setLevel] = useState<LevelId>('beginner')
  const [scrollRequest, setScrollRequest] = useState<{ level: LevelId; n: number } | null>(null)
  const [active, setActive] = useState<{ lesson: Lesson; unit: Unit; review?: boolean } | null>(null)
  const [noHearts, setNoHearts] = useState(false)
  const [chessGame, setChessGame] = useState<{ scenarioId: string; fen?: string; resume?: SavedGame; n: number } | null>(null)
  const playScenario = (scenarioId: string, fen?: string) => setChessGame((g) => ({ scenarioId, fen, n: (g?.n ?? 0) + 1 }))
  useDailyReminder()

  // Nivel de la primera lección pendiente: es el que se propone en la videollamada
  const nextLessonId = allLessons(course.id).find((l) => !progress.completed[l.id])?.id
  const currentLevel: LevelId = course.units.find((u) => u.lessons.some((l) => l.id === nextLessonId))?.level ?? 'advanced'

  const goToLevel = useCallback((l: LevelId) => {
    setTab('learn')
    setLevel(l)
    // espera a que el mapa esté montado antes de desplazar
    window.setTimeout(() => setScrollRequest((r) => ({ level: l, n: (r?.n ?? 0) + 1 })), 50)
  }, [])

  const startReview = () => {
    setNoHearts(false)
    setActive({ lesson: buildReview(course, progress), unit: REVIEW_UNIT, review: true })
  }

  const openLesson = (lesson: Lesson, unit: Unit) => {
    if (progress.hearts <= 0) return setNoHearts(true)
    setActive({ lesson, unit })
  }

  if (!progress.onboarded) {
    // Con sesión iniciada, primero se trae el progreso de la cuenta: así no se repite la bienvenida
    if (account.loading)
      return (
        <div className="fixed inset-0 flex flex-col items-center justify-center gap-4 bg-white" role="status">
          <Avatar size={120} slots={{}} />
          <p className="text-lg font-extrabold text-[#6B6B6B]">Cargando tu progreso…</p>
        </div>
      )
    return <Onboarding />
  }

  const lessonsAll = course.units.flatMap((u) => u.lessons)

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <AchievementToast onOpen={() => setTab('goals')} />
      <ConflictModal />
      <RolloverModal />

      <main className="mx-auto max-w-xl px-4 pt-6 pb-32">
        {tab === 'learn' && (
          <>
            <FreezeNotice />
            <StreakRepairBanner />
            <SeasonBanner onOpen={() => setTab('wardrobe')} />
            <LeagueBanner onOpen={() => setTab('league')} />
            <div className="mb-2 flex items-baseline justify-between">
              <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[#4B4B4B]">
                <CourseFlag course={course.id} decorative /> {course.name}
              </h1>
              <span className="text-sm font-bold text-[#6B6B6B]">
                {lessonsAll.filter((l) => progress.completed[l.id]).length}/{lessonsAll.length} lecciones
              </span>
            </div>
            {course.id === 'chess' && (
              <KikoCard onPlay={(id) => playScenario(id)} onResume={(g) => setChessGame({ scenarioId: g.scenarioId, resume: g, n: Date.now() })} />
            )}
            <LevelSelector current={level} onSelect={goToLevel} />
            <PathMap
              scrollRequest={scrollRequest}
              onVisibleLevel={setLevel}
              onStart={openLesson}
              onPlayUnit={
                course.id === 'chess'
                  ? (l) => {
                      const list = SCENARIOS.filter((s) => s.level === l)
                      playScenario((list.find((s) => !progress.chessWon.includes(s.id)) ?? list[0]).id)
                    }
                  : undefined
              }
            />
          </>
        )}
        {tab === 'league' && <LeagueScreen />}
        {tab === 'goals' && <GoalsScreen />}
        {tab === 'wardrobe' && <Wardrobe />}
        {tab === 'call' && <VideoCall key={course.id} defaultLevel={currentLevel} />}

        <p className="mt-16 flex items-center justify-center gap-1.5 text-center text-xs font-bold text-[#6B6B6B]">
          <Smartphone size={14} aria-hidden /> Tu progreso se guarda en este dispositivo y navegador.
        </p>
        {DEV_MODE && <DevTools onJumpAdvanced={() => goToLevel('advanced')} />}
      </main>

      {/* Navegación inferior */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#E5E5E5] bg-white" aria-label="Secciones">
        <div className={`mx-auto grid max-w-xl ${tabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'}`}>
          {tabs.map(({ id, label, icon: Icon }) => {
            const on = tab === id
            return (
              <button
                key={id}
                onClick={() => {
                  setTab(id)
                  window.scrollTo({ top: 0 })
                }}
                aria-current={on ? 'page' : undefined}
                className="relative flex flex-col items-center gap-0.5 py-2.5"
              >
                {on && <motion.span layoutId="tab-pill" className="absolute inset-x-4 inset-y-1.5 rounded-2xl border-2 border-[#84D8FF] bg-[#DDF4FF]" />}
                <Icon size={26} strokeWidth={2.5} className={`relative ${on ? 'text-[#1CB0F6]' : 'text-[#6B6B6B]'}`} />
                <span className={`relative text-xs font-extrabold ${on ? 'text-[#1899D6]' : 'text-[#6B6B6B]'}`}>{label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Botón flotante de videollamada: en pantallas grandes, fuera de la columna para no tapar a Kiko */}
      {tab === 'learn' && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          onClick={() => setTab('call')}
          className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border-b-4 border-[#A568CC] bg-[#CE82FF] text-white shadow-lg lg:right-[calc(50%-22rem)]"
          aria-label="Videollamada con Kiko"
          title="Videollamada con Kiko"
        >
          <Video size={26} />
        </motion.button>
      )}

      {/* Sin vidas: se avisa antes de entrar en la lección */}
      <Modal open={noHearts} onClose={() => setNoHearts(false)}>
        <div className="text-center">
          <p className="text-6xl">💔</p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#4B4B4B]">No te quedan vidas</h2>
          <p className="mt-2 font-bold text-[#6B6B6B]">
            Recuperas una cada {HEART_REGEN_MS / 60000} minutos. O gana una gratis repasando tus errores: en el repaso no pierdes vidas.
          </p>
          <div className="mt-6 grid gap-3">
            <Button3D variant="gold" onClick={startReview}>
              Repasar errores: +1 ❤️ gratis
            </Button3D>
            <Button3D
              variant="blue"
              disabled={progress.gems < REFILL_COST}
              onClick={() => {
                refillHearts(true)
                setNoHearts(false)
              }}
            >
              Recargar por {REFILL_COST} 💎 (tienes {progress.gems})
            </Button3D>
            <Button3D variant="secondary" onClick={() => setNoHearts(false)}>
              Ahora no
            </Button3D>
          </div>
        </div>
      </Modal>

      {chessGame && (
        <GameScreen
          key={chessGame.n}
          scenarioId={chessGame.scenarioId}
          startFen={chessGame.fen}
          resume={chessGame.resume}
          onExit={() => setChessGame(null)}
          onRestart={playScenario}
        />
      )}

      {active && (
        <LessonScreen
          key={active.lesson.id + (active.review ? '-r' : '')}
          lesson={active.lesson}
          unit={active.unit}
          review={active.review}
          onExit={() => setActive(null)}
          onStartReview={startReview}
        />
      )}
    </div>
  )
}

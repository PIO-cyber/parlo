import { useAccount } from './store/useAccount'
import { Sticker } from './components/ui/Sticker'
import { Avatar } from './components/wardrobe/Avatar'
import { ConflictModal } from './components/account/ConflictModal'
import { LeagueBanner } from './components/league/LeagueBanner'
import { RolloverModal } from './components/league/RolloverModal'
import { motion } from 'framer-motion'
import { Home, Shield, Shirt, Smartphone, Trophy, Video } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { SavedGame } from './components/chess/savedGame'
import { KikoCard } from './components/chess/KikoCard'
import { DevTools } from './components/dev/DevTools'
import { FreezeNotice } from './components/events/FreezeNotice'
import { SeasonBanner } from './components/events/SeasonBanner'
import { StreakRepairBanner } from './components/events/StreakRepairBanner'
import { AchievementToast } from './components/goals/AchievementToast'
import { TopBar } from './components/hud/TopBar'
import { LevelSelector } from './components/map/LevelSelector'
import { PathMap } from './components/map/PathMap'
import { StageSelector } from './components/map/StageSelector'
import { Onboarding } from './components/onboarding/Onboarding'
import { Button3D } from './components/ui/Button3D'
import { StoriesCard } from './components/stories/StoriesCard'
import { STORIES } from './data/stories'
import { CourseFlag } from './components/ui/CourseFlag'
import { Modal } from './components/ui/Modal'
import { SCENARIOS } from './data/chessGames'
import { allLessons, COURSES, findExercise, loadCourse, useCourseLoaded } from './data/course'
import { useDailyReminder } from './hooks/useDailyReminder'
import { usePushReminder } from './hooks/usePushReminder'
import { DEV_MODE } from './lib/devMode'
import { shuffle } from './lib/matching'
import { AD_FUERZA, adsLeft, FUERZA_REVIEW, HEART_REGEN_MS, PLANS, REFILL_COST, useProgress, priceOf } from './store/useProgress'
import { FuerzaBattery } from './components/ui/FuerzaBattery'
import { Zavi } from './components/zavi/Zavi'
import { PlansCard } from './components/ui/PlansCard'
import { KikoAd } from './components/ui/KikoAd'
import { adsEnabled } from './lib/ads'
import { fetchServerPlan, paymentConfirmed } from './lib/payments'
import type { Course, Exercise, Lesson, LevelId, Progress, Unit } from './types'

// Pantallas que se descargan al abrirlas (así la app abre antes)
const loadLesson = () => import('./components/lesson/LessonScreen')
const LessonScreen = lazy(() => loadLesson().then((m) => ({ default: m.LessonScreen })))
const StoryScreen = lazy(() => import('./components/stories/StoryScreen').then((m) => ({ default: m.StoryScreen })))
const GameScreen = lazy(() => import('./components/chess/GameScreen').then((m) => ({ default: m.GameScreen })))
const LeagueScreen = lazy(() => import('./components/league/LeagueScreen').then((m) => ({ default: m.LeagueScreen })))
const GoalsScreen = lazy(() => import('./components/goals/GoalsScreen').then((m) => ({ default: m.GoalsScreen })))
const Wardrobe = lazy(() => import('./components/wardrobe/Wardrobe').then((m) => ({ default: m.Wardrobe })))
const VideoCall = lazy(() => import('./components/call/VideoCall').then((m) => ({ default: m.VideoCall })))
// Tras abrir, se adelanta la lección en segundo plano para que empezar sea inmediato
if (typeof window !== 'undefined') {
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500))
  idle(() => void loadLesson())
}

function ScreenLoading() {
  return (
    <div role="status" className="flex flex-col items-center py-16">
      <Avatar size={110} pose="think" />
      <p className="mt-3 font-extrabold text-[#6B6B6B]">Cargando…</p>
    </div>
  )
}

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
  // ── Plan pagado: siempre lo dice el servidor (tabla subscriptions) ──
  const { setServerPlan } = useProgress()
  const setServerPlanRef = useRef(setServerPlan)
  setServerPlanRef.current = setServerPlan
  const [payMsg, setPayMsg] = useState<{ text: string; busy: boolean } | null>(null)
  const userId = account.user?.id
  useEffect(() => {
    if (!userId) {
      setServerPlanRef.current(null)
      return
    }
    let stop = false
    const refresh = async () => {
      const plan = await fetchServerPlan()
      if (!stop) setServerPlanRef.current(plan)
      return plan
    }
    void refresh()
    // Al volver a la app se vuelve a preguntar
    const onFocus = () => void refresh()
    window.addEventListener('focus', onFocus)
    // Vuelta desde Wompi: la dirección trae ?id=<transacción>. No se activa nada hasta que el servidor lo confirme.
    const params = new URLSearchParams(window.location.search)
    const txId = params.get('id')
    if (txId) {
      params.delete('id')
      const q = params.toString()
      window.history.replaceState(null, '', window.location.pathname + (q ? `?${q}` : '') + window.location.hash)
      setPayMsg({ text: 'Confirmando tu pago…', busy: true })
      const started = Date.now()
      const poll = async () => {
        if (stop) return
        if (await paymentConfirmed(txId)) {
          const plan = await refresh()
          setPayMsg({ text: plan ? `¡Pago confirmado! Tu pase ${PLANS[plan.tier].name} ya está activo.` : 'Pago confirmado.', busy: false })
        } else if (Date.now() - started < 2 * 60 * 1000) window.setTimeout(poll, 3000)
        else setPayMsg({ text: 'Aún no recibimos la confirmación. Si el pago fue rechazado, no se cobró nada; si fue aprobado, el pase aparecerá en unos minutos.', busy: false })
      }
      void poll()
    }
    return () => {
      stop = true
      window.removeEventListener('focus', onFocus)
    }
  }, [userId])
  // La liga solo aparece si la app tiene cuentas configuradas
  const tabs = account.enabled ? TABS : TABS.filter((t) => t.id !== 'league')
  const course = COURSES[progress.course]
  // Cada curso se descarga al abrirlo; mientras tanto se muestra «Cargando…»
  const courseReady = useCourseLoaded(progress.course)
  const [loadFailed, setLoadFailed] = useState(false)
  useEffect(() => {
    setLoadFailed(false)
    loadCourse(progress.course).catch(() => setLoadFailed(true))
  }, [progress.course])
  // Quien llega con un enlace de invitación abre directamente la pestaña de la liga y los amigos
  const [tab, setTab] = useState<Tab>(() => (sessionStorage.getItem('kiko-invite-code') ? 'league' : 'learn'))
  const [level, setLevel] = useState<LevelId>('beginner')
  const [scrollRequest, setScrollRequest] = useState<{ level: LevelId; n: number } | null>(null)
  // Etapas: cada etapa se abre al terminar todas las lecciones de la anterior
  type StageId = 1 | 2 | 3
  const unitsOfStage = (s: StageId) => course.units.filter((u) => (u.stage ?? 1) === s)
  const stageCount = Math.max(1, ...course.units.map((u) => u.stage ?? 1)) as StageId
  const hasStages = stageCount > 1
  const leftIn = (s: StageId) => unitsOfStage(s).flatMap((u) => u.lessons).filter((l) => !progress.completed[l.id]).length
  const stage1Left = leftIn(1)
  const [stagePick, setStagePick] = useState<{ course: string; stage: StageId } | null>(null)
  const autoStage: StageId = stage1Left > 0 || stageCount === 1 ? 1 : leftIn(2) > 0 || stageCount === 2 ? 2 : 3
  const stage: StageId = hasStages ? (stagePick?.course === course.id ? stagePick.stage : autoStage) : 1
  // Lecciones que faltan de la etapa anterior a la elegida (0 si está abierta)
  const prevLeft = stage > 1 ? leftIn((stage - 1) as StageId) : 0
  const stageLevels = [...new Set(unitsOfStage(stage).map((u) => u.level))]
  const [active, setActive] = useState<{ lesson: Lesson; unit: Unit; review?: boolean } | null>(null)
  const [noHearts, setNoHearts] = useState(false)
  const [ad, setAd] = useState(false)
  const [storyId, setStoryId] = useState<string | null>(null)
  const [chessGame, setChessGame] = useState<{ scenarioId: string; fen?: string; resume?: SavedGame; n: number } | null>(null)
  const playScenario = (scenarioId: string, fen?: string) => setChessGame((g) => ({ scenarioId, fen, n: (g?.n ?? 0) + 1 }))
  useDailyReminder()
  usePushReminder()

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

  if (!courseReady)
    return (
      <div className="min-h-screen bg-white">
        <TopBar />
        <div className="flex flex-col items-center justify-center gap-4 pt-24" role="status">
          <Avatar size={110} slots={{}} pose="think" />
          {loadFailed ? (
            <>
              <p className="text-lg font-extrabold text-[#6B6B6B]">No se pudo cargar el curso. Revisa tu conexión.</p>
              <Button3D
                onClick={() => {
                  setLoadFailed(false)
                  loadCourse(progress.course).catch(() => setLoadFailed(true))
                }}
              >
                Reintentar
              </Button3D>
            </>
          ) : (
            <p className="text-lg font-extrabold text-[#6B6B6B]">
              Cargando {course.name}…
            </p>
          )}
        </div>
      </div>
    )

  const lessonsAll = course.units.flatMap((u) => u.lessons)

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      {/* En una lección, partida o historia el aviso espera: así no tapa la pregunta */}
      <AchievementToast paused={!!active || !!chessGame || !!storyId} onOpen={() => setTab('goals')} />
      {payMsg && (
        <div role="status" className="fixed inset-x-0 top-20 z-50 mx-auto flex w-[min(92vw,26rem)] items-center gap-2 rounded-2xl border-2 border-b-4 border-[#1CB0F6] bg-white p-3 font-extrabold text-[#1679A8] shadow-lg">
          {payMsg.busy && <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#1CB0F6] border-t-transparent" aria-hidden />}
          <span className="flex-1 text-center">{payMsg.text}</span>
          {!payMsg.busy && (
            <button type="button" className="text-[#6B6B6B]" aria-label="Cerrar" onClick={() => setPayMsg(null)}>
              ✕
            </button>
          )}
        </div>
      )}
      <ConflictModal />
      <RolloverModal />

      <motion.main key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="mx-auto max-w-xl px-4 pt-6 pb-32">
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
            <StoriesCard onOpen={setStoryId} />
            {hasStages && (
              <StageSelector
                stage={stage}
                count={stageCount}
                isOpen={(s) => s === 1 || leftIn((s - 1) as StageId) === 0}
                onSelect={(s) => {
                  setStagePick({ course: course.id, stage: s })
                  setLevel(unitsOfStage(s)[0].level)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              />
            )}
            {prevLeft > 0 ? (
              <div className="rounded-2xl border-2 border-[#E5E5E5] p-5 text-center">
                <p className="text-5xl" aria-hidden>🔒</p>
                <h2 className="mt-2 text-xl font-extrabold text-[#4B4B4B]">La Etapa {stage} se abre al terminar la Etapa {stage - 1}</h2>
                <p className="mt-1 font-bold text-[#6B6B6B]">
                  Te {prevLeft === 1 ? 'falta 1 lección' : `faltan ${prevLeft} lecciones`}. Esto te espera:
                </p>
                <ul className="mt-4 space-y-2 text-left">
                  {unitsOfStage(stage).map((u) => (
                    <li key={u.title} className="flex items-center gap-3 rounded-xl bg-[#F7F7F7] px-3 py-2 font-bold text-[#4B4B4B]">
                      <span aria-hidden><Sticker e={u.lessons[0].emoji} size={24} /></span>
                      <span>
                        {u.title} <span className="text-sm text-[#6B6B6B]">· {u.subtitle}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Button3D className="mt-5" onClick={() => setStagePick({ course: course.id, stage: (stage - 1) as StageId })}>
                  Seguir con la Etapa {stage - 1}
                </Button3D>
              </div>
            ) : (
              <>
            <LevelSelector current={level} levels={stageLevels} onSelect={goToLevel} />
            <PathMap
              stage={stage}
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
          </>
        )}
        <Suspense fallback={<ScreenLoading />}>
          {tab === 'league' && <LeagueScreen />}
          {tab === 'goals' && <GoalsScreen />}
          {tab === 'wardrobe' && <Wardrobe />}
          {tab === 'call' && <VideoCall key={course.id} defaultLevel={currentLevel} />}
        </Suspense>

        <p className="mt-16 flex items-center justify-center gap-1.5 text-center text-xs font-bold text-[#6B6B6B]">
          {account.user ? (
            <>☁️ Tu progreso se guarda en tu cuenta.</>
          ) : account.enabled ? (
            <>
              <Smartphone size={14} aria-hidden /> Tu progreso está solo en este dispositivo.
              <button onClick={() => setTab('goals')} className="font-extrabold text-[#1899D6] underline">
                Crea una cuenta
              </button>
            </>
          ) : (
            <>
              <Smartphone size={14} aria-hidden /> Tu progreso se guarda en este dispositivo y navegador.
            </>
          )}
        </p>
        {DEV_MODE && <DevTools onJumpAdvanced={() => goToLevel('advanced')} />}
      </motion.main>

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


      {/* Sin fuerza: se avisa antes de entrar en la lección */}
      <Modal open={noHearts} onClose={() => setNoHearts(false)}>
        <div className="text-center">
          <div className="flex items-end justify-center">
            <Avatar size={110} slots={{}} pose="sad" />
            <Zavi size={60} pose="sad" className="-ml-4" />
          </div>
          <h2 className="mt-3 flex items-center justify-center gap-2 text-2xl font-extrabold text-[#4B4B4B]">
            <FuerzaBattery value={0} size={26} /> Sin fuerza
          </h2>
          <p className="mt-2 font-bold text-[#6B6B6B]">
            Kiko y Zavi necesitan descansar. La fuerza se recarga sola: +1 cada {HEART_REGEN_MS / 60000} minutos. O gana {FUERZA_REVIEW} gratis
            repasando tus errores: el repaso no gasta fuerza.
          </p>
          <div className="mt-4 max-h-[40vh] overflow-y-auto">
            <PlansCard onBought={() => setNoHearts(false)} />
          </div>
          <div className="mt-4 grid gap-3">
            <Button3D variant="gold" onClick={startReview}>
              Repasar errores: +{FUERZA_REVIEW} ⚡ gratis
            </Button3D>
            {adsEnabled && adsLeft(progress) > 0 && (
              <Button3D variant="gold" onClick={() => setAd(true)}>
                ▶ Ver anuncio de Kiko: +{AD_FUERZA} ⚡ gratis
              </Button3D>
            )}
            <Button3D
              variant="blue"
              disabled={progress.gems < priceOf(progress, REFILL_COST)}
              onClick={() => {
                refillHearts(true)
                setNoHearts(false)
              }}
            >
              Recargar fuerza por {priceOf(progress, REFILL_COST)} <Sticker e="💎" size={18} /> (tienes {progress.gems})
            </Button3D>
            <Button3D variant="secondary" onClick={() => setNoHearts(false)}>
              Ahora no
            </Button3D>
          </div>
        </div>
      </Modal>

      <KikoAd
        open={ad}
        onClose={(rewarded) => {
          setAd(false)
          if (rewarded) setNoHearts(false)
        }}
      />

      <Suspense fallback={<div className="fixed inset-0 z-40 flex items-center justify-center bg-white"><ScreenLoading /></div>}>
      {storyId && (course.id === 'de' || course.id === 'en') && (
        <StoryScreen
          key={storyId}
          story={STORIES[course.id].find((s) => s.id === storyId)!}
          lang={course.speechLang}
          onExit={() => setStoryId(null)}
        />
      )}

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
      </Suspense>
    </div>
  )
}

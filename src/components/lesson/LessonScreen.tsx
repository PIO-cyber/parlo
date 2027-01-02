import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, X } from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { COURSES } from '../../data/course'
import { wordsWithHints } from '../../data/glossary'
import { HintAnswers, hintTexts, meaningReveals, NewWords, newWordsOf, wordInAnswers } from '../../lib/hints'
import { checkWritten, matchesSpoken } from '../../lib/matching'
import { sounds } from '../../lib/sounds'
import { AD_FUERZA, adsLeft, COMBO_EVERY, comboGain, FUERZA_REVIEW, HEART_REGEN_MS, maxFuerza, planOf, REFILL_COST, REVIEW_XP, useProgress, priceOf } from '../../store/useProgress'
import { FuerzaBattery, fuerzaColor } from '../ui/FuerzaBattery'
import { Zavi, ZaviSays, zaviCheer, zaviComfort } from '../zavi/Zavi'
import { Teo } from '../teo/Teo'
import { PlansCard } from '../ui/PlansCard'
import { KikoAd } from '../ui/KikoAd'
import { adsEnabled } from '../../lib/ads'
import type { Exercise, Lesson, LessonReward, Unit } from '../../types'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'
import { ProgressBar } from '../ui/ProgressBar'
import { FeedbackPanel } from './FeedbackPanel'
import { LessonSummary } from './LessonSummary'
import { MatchPairs } from './MatchPairs'
import { MultipleChoice } from './MultipleChoice'
import { VoiceFlashcard } from './VoiceFlashcard'
import { WordOrder } from './WordOrder'
import { WriteAnswer } from './WriteAnswer'
import { Avatar, slotsForOutfit } from '../wardrobe/Avatar'

function isCorrect(ex: Exercise, pending: string[]): boolean {
  switch (ex.kind) {
    case 'choice':
      return pending[0] === ex.answer
    case 'order':
      return pending.join(' ') === ex.answer.join(' ')
    case 'voice':
      return matchesSpoken(pending, ex.answers)
    case 'board':
      return ex.answer.includes(pending[0])
    case 'match':
      return pending[0] === 'done'
    case 'write':
      return checkWritten(pending[0] ?? '', ex.answers).result !== 'wrong'
  }
}

/** Respuestas que las pistas no deben revelar mientras se responde. */
function answersOf(ex: Exercise): string[] {
  switch (ex.kind) {
    case 'choice':
      return [ex.answer]
    case 'order':
      return [ex.answer.join(' ')]
    case 'voice':
      return [...ex.answers, ex.hint]
    case 'board':
      return []
    case 'match':
      return ex.pairs.flat()
    case 'write':
      return ex.answers
  }
}

function correctText(ex: Exercise): string {
  switch (ex.kind) {
    case 'choice':
      return ex.answer
    case 'order':
      return ex.answer.join(' ')
    case 'voice':
      return ex.hint
    case 'board':
      return ex.mode === 'square' ? `Casilla ${ex.answer[0]}` : `${ex.answer[0].slice(0, 2)} → ${ex.answer[0].slice(2)}`
    case 'match':
      return ex.pairs.map(([a, b]) => `${a} = ${b}`).join(' · ')
    case 'write':
      return ex.answers[0]
  }
}

interface Props {
  lesson: Lesson
  unit: Unit
  onExit: () => void
  /** Repaso de errores: no se gasta fuerza y al terminar se ganan 20 */
  review?: boolean
  /** Abre un repaso (salida gratis cuando no queda fuerza) */
  onStartReview?: () => void
}

const NO_NEW_WORDS = new Set<string>()

// El tablero (con chess.js) solo se descarga en lecciones de ajedrez
const ChessBoard = lazy(() => import('./ChessBoard').then((m) => ({ default: m.ChessBoard })))

export function LessonScreen({ lesson, unit, onExit, review = false, onStartReview }: Props) {
  const { progress, spendFuerza, gainFuerza, refillHearts, completeLesson, failLesson, recordMistake, completeReview, markHintTipSeen } = useProgress()
  const course = COURSES[progress.course]
  const total = lesson.exercises.length

  const [queue, setQueue] = useState<Exercise[]>(lesson.exercises)
  const [pos, setPos] = useState(0)
  const [pending, setPending] = useState<string[] | null>(null)
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle')
  const [typoNote, setTypoNote] = useState<string | null>(null)
  const [done, setDone] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [reward, setReward] = useState<LessonReward | null>(null)
  const [reviewDone, setReviewDone] = useState(false)
  const [outOfHearts, setOutOfHearts] = useState(!review && progress.hearts <= 0)
  const [ad, setAd] = useState(false)
  const [confirmExit, setConfirmExit] = useState(false)
  // Aciertos seguidos: cada 5 se recarga un poco de fuerza, con animación
  const [combo, setCombo] = useState(0)
  const [comboFx, setComboFx] = useState<{ gain: number; key: number } | null>(null)
  const fMax = maxFuerza(progress)
  const unlimited = !!planOf(progress)?.unlimited
  const [showWords, setShowWords] = useState(false)
  const lessonWords = wordsWithHints(progress.course, lesson.exercises.flatMap((e) => hintTexts(e, !course.hintsQuotedOnly)))

  const ex = queue[pos]
  // Palabras que el curso enseña por primera vez en esta lección
  const newWords = useMemo(() => (review ? new Set<string>() : newWordsOf(progress.course, lesson.id)), [review, progress.course, lesson.id])
  // Mientras se responde, ni las pistas ni la lista revelan la respuesta
  const hidden = status === 'idle' ? answersOf(ex) : []
  const visibleWords = lessonWords.filter((w) => !meaningReveals(w.meaning, hidden) && !wordInAnswers(w.word, hidden))

  const check = useCallback(() => {
    if (!pending || pending.length === 0 || status !== 'idle') return
    const ok = isCorrect(ex, pending)
    // Escrito con un error pequeño: cuenta como bien, pero se avisa de la escritura correcta
    const written = ex.kind === 'write' ? checkWritten(pending[0] ?? '', ex.answers) : null
    setTypoNote(written?.result === 'typo' ? `¡Bien! Ojo con la escritura: «${written.answer}»` : null)
    setAttempts((a) => a + 1)
    if (ok) {
      sounds.correct()
      if (!review) {
        spendFuerza(true)
        const run = combo + 1
        setCombo(run)
        if (run % COMBO_EVERY === 0 && !unlimited) {
          const gain = comboGain()
          gainFuerza(gain)
          setComboFx({ gain, key: Date.now() })
          window.setTimeout(() => setComboFx(null), 2200)
        }
      }
      setDone((d) => d + 1)
      setStatus('correct')
    } else {
      sounds.wrong()
      setMistakes((m) => m + 1)
      if (!review) spendFuerza(false)
      setCombo(0)
      if (ex.id) recordMistake(ex.id)
      setQueue((q) => [...q, ex]) // se repite al final de la lección
      setStatus('wrong')
    }
  }, [ex, pending, status, spendFuerza, gainFuerza, combo, unlimited, review, recordMistake])

  // Emparejar: cada pareja equivocada cuesta fuerza; al terminar se comprueba solo
  const matchMistake = useCallback(() => {
    sounds.wrong()
    setMistakes((m) => m + 1)
    setAttempts((n) => n + 1)
    if (ex.id) recordMistake(ex.id)
    setCombo(0)
    if (review) return
    if (spendFuerza(false) <= 0 && !unlimited) setOutOfHearts(true)
  }, [ex, review, spendFuerza, unlimited, recordMistake])

  useEffect(() => {
    if (ex.kind === 'match' && pending?.[0] === 'done' && status === 'idle') check()
  }, [ex, pending, status, check])

  const goNext = useCallback(() => {
    const next = pos + 1
    if (next >= queue.length) {
      if (review) {
        completeReview(lesson.exercises.flatMap((e) => (e.id ? [e.id] : [])))
        sounds.fanfare()
        setReviewDone(true)
        return
      }
      const r = completeLesson(lesson.id, mistakes === 0)
      setReward(r)
      return
    }
    setPos(next)
    setPending(null)
    setStatus('idle')
  }, [pos, queue.length, completeLesson, completeReview, lesson, mistakes, review])

  const advance = useCallback(() => {
    if (!review && !unlimited && progress.hearts <= 0 && pos + 1 < queue.length) {
      setOutOfHearts(true)
      return
    }
    goNext()
  }, [progress.hearts, goNext, review, unlimited, pos, queue.length])

  const skip = () => {
    setDone((d) => d + 1)
    goNext()
  }

  const quit = () => {
    if (!review) failLesson()
    onExit()
  }

  // Enter = comprobar / continuar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || reward || reviewDone || outOfHearts || confirmExit || showWords) return
      e.preventDefault()
      if (status === 'idle') check()
      else advance()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, check, advance, reward, reviewDone, outOfHearts, confirmExit, showWords])

  if (reviewDone) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6 text-center">
        <p className="text-7xl">💪</p>
        <h1 className="mt-4 text-3xl font-extrabold text-[#FF9600]">¡Repaso completado!</h1>
        <p className="mt-2 font-bold text-[#6B6B6B]">Repasar tus errores es la mejor forma de no repetirlos.</p>
        <div className="mt-6 flex gap-3">
          <span className="flex items-center gap-1 rounded-2xl bg-[#E5F8D4] px-4 py-2 text-lg font-extrabold text-[#3C9A00]">
            +{FUERZA_REVIEW} <FuerzaBattery value={1} max={1} size={20} />
          </span>
          <span className="rounded-2xl bg-[#FFF5D6] px-4 py-2 text-lg font-extrabold text-[#CC9A00]">+{REVIEW_XP} XP</span>
        </div>
        <div className="mt-8 w-full max-w-sm">
          <Button3D full onClick={onExit} autoFocus>
            Continuar
          </Button3D>
        </div>
      </div>
    )
  }

  if (reward) {
    const accuracy = attempts === 0 ? 100 : Math.round(((attempts - mistakes) / attempts) * 100)
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
        <LessonSummary reward={reward} accuracy={accuracy} onContinue={onExit} />
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white">
      {/* Cabecera */}
      <div className="mx-auto flex w-full max-w-2xl items-center gap-4 px-4 pt-5 pb-2">
        <button
          onClick={() => (done > 0 ? setConfirmExit(true) : onExit())}
          className="text-[#6B6B6B] hover:text-[#6B6B6B]"
          aria-label="Salir de la lección"
        >
          <X size={28} strokeWidth={3} />
        </button>
        <ProgressBar value={done / total} color={unit.color} />
        {lessonWords.length > 0 && (
          <button
            onClick={() => setShowWords(true)}
            className="flex items-center gap-1 rounded-xl border-2 border-[#E5E5E5] px-2 py-1 text-xs font-extrabold uppercase text-[#1899D6] hover:bg-[#F7F7F7]"
            aria-label="Ver las pistas de las palabras de esta lección"
          >
            <BookOpen size={16} /> Pistas
          </button>
        )}
        {review ? (
          <span className="whitespace-nowrap rounded-xl bg-[#FFF3E0] px-2 py-1 text-xs font-extrabold uppercase text-[#CC7700]">Repaso · sin gastar fuerza</span>
        ) : (
          <div
            className="relative flex items-center gap-1 font-extrabold"
            style={{ color: unlimited ? '#1CB0F6' : fuerzaColor(progress.hearts, fMax) }}
            aria-label={unlimited ? 'Fuerza ilimitada' : `Fuerza: ${progress.hearts} de ${fMax}`}
          >
            <motion.span key={progress.hearts} initial={{ scale: 1.3 }} animate={{ scale: 1 }}>
              <FuerzaBattery value={progress.hearts} max={fMax} unlimited={unlimited} size={24} />
            </motion.span>
            {unlimited ? '∞' : progress.hearts}
            {/* combo de aciertos: la batería se carga */}
            <AnimatePresence>
              {comboFx && (
                <motion.span
                  key={comboFx.key}
                  className="absolute -bottom-7 right-0 whitespace-nowrap rounded-lg bg-[#58CC02] px-1.5 py-0.5 text-xs text-white"
                  initial={{ opacity: 0, y: -6, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  +{comboFx.gain} ⚡
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Ejercicio */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="mx-auto max-w-2xl px-4 py-6">
          {review && pos < total && (
            <p className="mb-3 text-sm font-extrabold uppercase text-[#CC7700]">🔁 Repaso de tus errores</p>
          )}
          {!review && pos >= total && (
            <p className="mb-3 text-sm font-extrabold uppercase text-[#FF9600]">🔁 Repaso de errores</p>
          )}
          {!progress.hintTipSeen && lessonWords.length > 0 && status === 'idle' && (
            <div className="mb-4 flex items-center gap-3 rounded-2xl border-2 border-[#84D8FF] bg-[#DDF4FF] p-3">
              <span className="text-3xl" aria-hidden>
                🦊
              </span>
              <p className="flex-1 font-bold text-[#1F5F80]">
                <span className="font-extrabold">Truco:</span> toca una palabra subrayada que no conozcas para ver qué significa. ¡Es gratis!
              </p>
              <button onClick={markHintTipSeen} className="rounded-lg px-2 py-1 text-sm font-extrabold text-[#1899D6] hover:bg-white/60">
                Entendido
              </button>
            </div>
          )}
          {/* «Palabra nueva» solo mientras respondes: al comprobar deja de marcarse */}
          <NewWords.Provider value={status === 'idle' ? newWords : NO_NEW_WORDS}>
          <HintAnswers.Provider value={hidden}>
          <AnimatePresence mode="wait">
            <motion.div
              key={pos}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.2 }}
            >
              {ex.kind === 'choice' && (
                <MultipleChoice
                  exercise={ex}
                  lang={course.speechLang}
                  selected={pending?.[0] ?? null}
                  status={status}
                  onSelect={(o) => setPending([o])}
                />
              )}
              {ex.kind === 'order' && (
                <WordOrder exercise={ex} disabled={status !== 'idle'} onChange={(t) => setPending(t.length ? t : null)} />
              )}
              {ex.kind === 'board' && (
                <Suspense fallback={<div className="mx-auto aspect-square w-full max-w-sm animate-pulse rounded-xl bg-[#E5E5E5]" />}><ChessBoard exercise={ex} disabled={status !== 'idle'} wrong={status === 'wrong'} onChange={(a) => setPending(a ? [a] : null)} /></Suspense>
              )}
              {ex.kind === 'write' && (
                <WriteAnswer
                  key={ex.id}
                  exercise={ex}
                  lang={course.speechLang}
                  value={pending?.[0] ?? ''}
                  disabled={status !== 'idle'}
                  onChange={(t) => setPending(t.trim() ? [t] : null)}
                />
              )}
              {ex.kind === 'match' && (
                <MatchPairs exercise={ex} lang={course.speechLang} onMistake={matchMistake} onDone={() => setPending(['done'])} />
              )}
              {ex.kind === 'voice' && (
                <VoiceFlashcard
                  exercise={ex}
                  lang={course.speechLang}
                  instruction={course.voiceInstruction}
                  disabled={status !== 'idle'}
                  onChange={setPending}
                  onSkip={skip}
                />
              )}
            </motion.div>
          </AnimatePresence>
          </HintAnswers.Provider>
          </NewWords.Provider>
        </div>
      </main>

      {/* Combo: 5 aciertos seguidos cargan la batería */}
      <AnimatePresence>
        {comboFx && (
          <motion.div
            key={comboFx.key}
            className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            role="status"
          >
            <div className="flex items-center gap-3 rounded-3xl border-2 border-b-4 border-[#58A700] bg-white px-5 py-3 shadow-xl">
              <motion.div animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] }} transition={{ duration: 0.6, repeat: 2 }}>
                <FuerzaBattery value={progress.hearts} max={fMax} size={40} />
              </motion.div>
              <div>
                <p className="text-xs font-extrabold uppercase text-[#58A700]">¡Combo de {COMBO_EVERY}!</p>
                <p className="text-xl font-extrabold text-[#4B4B4B]">+{comboFx.gain} de fuerza ⚡</p>
              </div>
              <div className="flex items-end">
                <Zavi size={44} pose="happy" outfit={progress.equippedOutfit} />
                <Teo size={48} outfit={progress.equippedOutfit} pose="happy" className="-ml-2" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pie: comprobar o feedback */}
      <div className="relative">
        <AnimatePresence>
          {status !== 'idle' && (
            <div key={`zavi-${pos}`} className="pointer-events-none absolute -top-[76px] right-3 z-10 flex items-end">
              <Teo size={50} outfit={progress.equippedOutfit} pose={status === 'correct' ? 'happy' : 'sad'} className="-mr-1 mb-0.5 shrink-0" />
              <ZaviSays
                outfit={progress.equippedOutfit}
                size={56}
                pose={status === 'correct' ? 'happy' : 'sad'}
                text={status === 'correct' ? zaviCheer(attempts) : zaviComfort(attempts)}
              />
            </div>
          )}
        </AnimatePresence>
        {status === 'idle' ? (
          <div className="border-t-2 border-[#E5E5E5]">
            <div className="mx-auto flex max-w-2xl justify-end px-4 py-5">
              <Button3D disabled={!pending || pending.length === 0} onClick={check} className="w-full sm:w-auto sm:min-w-[160px]">
                Comprobar
              </Button3D>
            </div>
          </div>
        ) : (
          <FeedbackPanel
            key={pos}
            status={status}
            correctText={correctText(ex)}
            explanation={ex.why}
            note={status === 'correct' ? (typoNote ?? undefined) : undefined}
            onContinue={advance}
            speak={ex.kind === 'choice' && ex.speak && ex.speak === ex.answer ? { text: ex.speak, lang: course.speechLang } : undefined}
          />
        )}
      </div>

      {/* Sin fuerza */}
      <Modal open={outOfHearts}>
        <div className="text-center">
          <div className="flex items-end justify-center">
            <Avatar size={120} slots={slotsForOutfit(progress.equippedOutfit)} pose="sad" />
            <Zavi size={64} outfit={progress.equippedOutfit} pose="sad" className="-ml-4" />
            <Teo size={70} outfit={progress.equippedOutfit} pose="sad" className="-ml-3" />
          </div>
          <h2 className="mt-3 flex items-center justify-center gap-2 text-2xl font-extrabold text-[#4B4B4B]">
            <FuerzaBattery value={0} size={26} /> Kiko, Zavi y Teo se quedaron sin fuerza
          </h2>
          <p className="mt-2 font-bold text-[#6B6B6B]">
            La fuerza se recarga sola: 1 punto cada {HEART_REGEN_MS / 60000} minutos. También ganas {FUERZA_REVIEW} gratis repasando tus
            errores, recargarla con gemas o activar un plan.
          </p>
          <div className="mt-4 max-h-[40vh] overflow-y-auto">
            <PlansCard
              onBought={() => {
                setOutOfHearts(false)
                if (status !== 'idle') goNext()
              }}
            />
          </div>
          <div className="mt-6 grid gap-3">
            {onStartReview && (
              <Button3D
                variant="gold"
                onClick={() => {
                  if (!review) failLesson()
                  onStartReview()
                }}
              >
                Repasar errores: +{FUERZA_REVIEW} ⚡ gratis
              </Button3D>
            )}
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
                setOutOfHearts(false)
                if (status !== 'idle') goNext()
              }}
            >
              Recargar fuerza por {priceOf(progress, REFILL_COST)} 💎 (tienes {progress.gems})
            </Button3D>
            <Button3D variant="secondary" onClick={quit}>
              Salir de la lección
            </Button3D>
          </div>
        </div>
      </Modal>

      <KikoAd
        open={ad}
        onClose={(rewarded) => {
          setAd(false)
          if (!rewarded) return
          setOutOfHearts(false)
          if (status !== 'idle') goNext()
        }}
      />

      {/* Pistas de todas las palabras de la lección */}
      <Modal open={showWords} onClose={() => setShowWords(false)}>
        <h2 className="pr-8 text-2xl font-extrabold text-[#4B4B4B]">📖 Pistas de la lección</h2>
        <p className="mt-1 text-sm font-bold text-[#6B6B6B]">
          {course.hintListLabel} En los ejercicios
          aparecen subrayadas: tócalas para ver su significado.
          {visibleWords.length < lessonWords.length && ' Las palabras que responden la pregunta actual están ocultas.'}
        </p>
        <dl className="mt-4 divide-y-2 divide-[#F0F0F0]">
          {visibleWords.map((w) => (
            <div key={w.word} className="flex gap-3 py-2">
              <dt className={`w-32 shrink-0 font-extrabold text-[#1899D6] ${progress.course === 'code' ? 'font-mono' : ''}`}>{w.word}</dt>
              <dd className="font-bold text-[#4B4B4B]">{w.meaning}</dd>
            </div>
          ))}
        </dl>
      </Modal>

      {/* Confirmar salida */}
      <Modal open={confirmExit} onClose={() => setConfirmExit(false)}>
        <div className="text-center">
          <p className="text-6xl">🦊</p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#4B4B4B]">¡Espera, no te vayas!</h2>
          <p className="mt-2 font-bold text-[#6B6B6B]">
            Si sales ahora perderás el progreso de esta lección
            {progress.repair.active ? ' y se reiniciará el rescate de racha' : ''}.
          </p>
          <div className="mt-6 grid gap-3">
            <Button3D onClick={() => setConfirmExit(false)}>Seguir aprendiendo</Button3D>
            <Button3D variant="ghost" onClick={quit} className="text-[#FF4B4B]">
              Terminar lección
            </Button3D>
          </div>
        </div>
      </Modal>
    </div>
  )
}

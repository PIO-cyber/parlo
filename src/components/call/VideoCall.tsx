import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Lightbulb, Mic, PhoneOff, Repeat, Send, Snail, Square, Video, Wand2, Zap } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CALL_SCRIPTS } from '../../data/conversation'
import { COURSES, LEVEL_LABEL } from '../../data/course'
import { useSpeak } from '../../hooks/useSpeak'
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition'
import { askLlm, llmAvailable, LlmLimitError, type ChatMessage } from '../../lib/llm'
import { useAccount } from '../../store/useAccount'
import { DEV_MODE } from '../../lib/devMode'
import { containsKeyword, nearKeyword } from '../../lib/matching'
import { sounds } from '../../lib/sounds'
import { useProgress } from '../../store/useProgress'
import type { LevelId } from '../../types'
import { Avatar, slotsForOutfit } from '../wardrobe/Avatar'
import { Button3D } from '../ui/Button3D'
import { CourseFlag } from '../ui/CourseFlag'

type Phase = 'idle' | 'ringing' | 'live' | 'ended'
interface Msg {
  from: 'ai' | 'user' | 'note'
  text: string
  translation?: string
}

/** XP por cada respuesta correcta y extra por terminar la llamada */
const ANSWER_XP = 5
const FINISH_XP = 10
const LLM_MAX_TURNS = 6
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export function VideoCall({ defaultLevel }: { defaultLevel: LevelId }) {
  const { progress, addXp, recordCall } = useProgress()
  const course = COURSES[progress.course]
  const [level, setLevel] = useState<LevelId>(defaultLevel)
  const script = CALL_SCRIPTS[course.id][level]

  const [phase, setPhase] = useState<Phase>('idle')
  const [messages, setMessages] = useState<Msg[]>([])
  const [busy, setBusy] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [text, setText] = useState('')
  const { user } = useAccount()
  const aiReady = llmAvailable && !!user
  const [useLlm, setUseLlm] = useState(aiReady)
  useEffect(() => setUseLlm(aiReady), [aiReady])
  const [completed, setCompleted] = useState(false)
  const [earned, setEarned] = useState(0)
  const [hintShown, setHintShown] = useState(-1)

  const turnRef = useRef(0)
  const attemptsRef = useRef(0)
  const userTurnsRef = useRef(0)
  const historyRef = useRef<ChatMessage[]>([])
  const activeRef = useRef(false)
  const transcriptEnd = useRef<HTMLDivElement>(null)

  const { speak, cancel, speaking } = useSpeak()

  useEffect(() => setLevel(defaultLevel), [defaultLevel])

  // Cronómetro de la llamada
  useEffect(() => {
    if (phase !== 'live') return
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [phase])

  useEffect(() => {
    transcriptEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages])

  useEffect(
    () => () => {
      activeRef.current = false
    },
    [],
  )

  const push = (m: Msg) => setMessages((ms) => [...ms, m])

  const aiSay = useCallback(
    async (line: string, translation?: string) => {
      if (!activeRef.current) return
      push({ from: 'ai', text: line, translation })
      await speak(line, script.lang)
    },
    [speak, script.lang],
  )

  const endCall = useCallback(
    (finished: boolean) => {
      activeRef.current = false
      cancel()
      sounds.hangup()
      setPhase('ended')
      setBusy(false)
      setCompleted(finished)
      if (finished) {
        addXp(FINISH_XP)
        recordCall()
        setEarned((x) => x + FINISH_XP)
      }
    },
    [cancel, addXp, recordCall],
  )

  const nextTurn = useCallback(async () => {
    attemptsRef.current = 0
    turnRef.current += 1
    const next = script.turns[turnRef.current]
    if (!next) {
      await aiSay(script.goodbye, script.goodbyeTranslation)
      if (activeRef.current) endCall(true)
      return
    }
    await wait(250)
    await aiSay(next.ask, next.translation)
  }, [script, aiSay, endCall])

  const reward = useCallback(() => {
    addXp(ANSWER_XP)
    setEarned((x) => x + ANSWER_XP)
  }, [addXp])

  const respondOffline = useCallback(
    async (answer: string) => {
      const turn = script.turns[turnRef.current]
      if (!turn) return
      if (containsKeyword(answer, turn.expect)) {
        reward()
        push({ from: 'note', text: `+${ANSWER_XP} XP` })
        await aiSay(turn.good, turn.goodTranslation)
        await nextTurn()
      } else if (attemptsRef.current === 0) {
        attemptsRef.current = 1
        push({ from: 'note', text: turn.hint })
        if (nearKeyword(answer, turn.expect)) await aiSay(script.retry, script.retryTranslation)
        else await aiSay(script.wrong, script.wrongTranslation)
      } else {
        await aiSay(`${script.moveOn} ${turn.sample}`)
        await nextTurn()
      }
    },
    [script, aiSay, nextTurn, reward],
  )

  const handleUser = useCallback(
    async (answer: string) => {
      const clean = answer.trim()
      if (!clean || !activeRef.current || busy) return
      push({ from: 'user', text: clean })
      setBusy(true)
      try {
        if (useLlm) {
          historyRef.current.push({ role: 'user', content: clean })
          userTurnsRef.current += 1
          try {
            const reply = await askLlm(course.id, level, historyRef.current)
            reward() // con LLM, cada respuesta completa cuenta
            historyRef.current.push({ role: 'assistant', content: reply.reply })
            await aiSay(reply.reply, reply.translation)
            if (userTurnsRef.current >= LLM_MAX_TURNS && activeRef.current) {
              await aiSay(script.goodbye, script.goodbyeTranslation)
              if (activeRef.current) endCall(true)
            }
          } catch (e) {
            historyRef.current.pop()
            setUseLlm(false)
            push({
              from: 'note',
              text:
                e instanceof LlmLimitError
                  ? 'Hoy ya usaste tus mensajes con Kiko IA. Mañana hay más: sigo en modo práctica.'
                  : 'No se pudo conectar con la IA: sigo en modo práctica sin conexión.',
            })
            await respondOffline(clean)
          }
        } else {
          await respondOffline(clean)
        }
      } finally {
        setBusy(false)
      }
    },
    [busy, useLlm, aiSay, script, endCall, respondOffline, reward],
  )

  const rec = useSpeechRecognition(script.lang, (alts) => void handleUser(alts[0] ?? ''))

  const startCall = async () => {
    setMessages([])
    setElapsed(0)
    setCompleted(false)
    setEarned(0)
    turnRef.current = 0
    attemptsRef.current = 0
    userTurnsRef.current = 0
    setHintShown(-1)
    activeRef.current = true
    setPhase('ringing')
    setBusy(true)
    sounds.ring()
    await wait(900)
    sounds.ring()
    await wait(1100)
    if (!activeRef.current) return
    setPhase('live')
    const first = script.turns[0]
    historyRef.current = [{ role: 'assistant', content: first.ask }]
    await aiSay(first.ask, first.translation)
    setBusy(false)
  }

  const currentTurn = script.turns[Math.min(turnRef.current, script.turns.length - 1)]
  const lastAi = [...messages].reverse().find((m) => m.from === 'ai')
  const canTalk = phase === 'live' && !busy

  // ── Pantalla inicial ──────────────────────────────────────────────────────
  if (phase === 'idle' || phase === 'ended') {
    return (
      <div className="rounded-3xl border-2 border-[#E5E5E5] p-6 text-center">
        <div className="flex justify-center">
          <Avatar size={150} slots={slotsForOutfit(progress.equippedOutfit)} speaking={phase === 'idle'} />
        </div>
        {phase === 'ended' ? (
          <>
            <h2 className="mt-4 text-2xl font-extrabold text-[#4B4B4B]">{completed ? '¡Llamada completada! 🎉' : 'Llamada finalizada'}</h2>
            <p className="mt-1 font-bold text-[#6B6B6B]">
              Duración {fmt(elapsed)} · {messages.filter((m) => m.from === 'user').length} respuestas tuyas
            </p>
            {earned > 0 ? (
              <p className="mt-3 inline-flex items-center gap-1 rounded-xl bg-[#FFF5D6] px-3 py-1.5 font-extrabold text-[#A07800]">
                <Zap size={18} fill="currentColor" /> +{earned} XP{completed ? ` (incluye ${FINISH_XP} por terminarla)` : ''}
              </p>
            ) : (
              <p className="mt-3 text-sm font-bold text-[#6B6B6B]">Ganas {ANSWER_XP} XP por cada respuesta correcta y {FINISH_XP} más al terminar la llamada.</p>
            )}
          </>
        ) : (
          <>
            <h2 className="mt-4 text-2xl font-extrabold text-[#4B4B4B]">Videollamada con Kiko</h2>
            <p className="mt-1 font-bold text-[#6B6B6B]">
              {course.callIntro}
            </p>
          </>
        )}

        <div className="mx-auto mt-5 grid max-w-sm grid-cols-3 gap-2">
          {(['beginner', 'intermediate', 'advanced'] as LevelId[]).map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`rounded-xl border-2 border-b-4 px-2 py-2 text-sm font-extrabold ${
                level === l ? 'border-[#84D8FF] bg-[#DDF4FF] text-[#1899D6]' : 'border-[#E5E5E5] text-[#6B6B6B]'
              }`}
            >
              {LEVEL_LABEL[l]}
            </button>
          ))}
        </div>

        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] px-3 py-1 text-xs font-extrabold text-[#6B6B6B]">
          <Bot size={14} />
          {useLlm ? 'Kiko IA: conversación libre' : 'Práctica sin conexión'}
        </p>
        {llmAvailable && !user && (
          <p className="mt-2 text-xs font-bold text-[#6B6B6B]">Crea una cuenta (en Logros) para conversar libremente con Kiko IA.</p>
        )}

        <div className="mt-6">
          <Button3D size="lg" onClick={startCall} className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap">
            <Video size={22} className="shrink-0" /> {phase === 'ended' ? 'Volver a llamar' : 'Iniciar videollamada'}
          </Button3D>
        </div>
        {!rec.supported && (
          <p className="mt-4 text-sm font-bold text-[#FF9600]">
            Tu navegador no reconoce la voz: podrás escribir tus respuestas.
          </p>
        )}
      </div>
    )
  }

  // ── Llamada en curso ─────────────────────────────────────────────────────
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-b from-[#2B3A55] to-[#11182A] sm:aspect-video">
        <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-sm font-extrabold text-white">
          <span className={`h-2.5 w-2.5 rounded-full ${phase === 'live' ? 'animate-pulse bg-[#FF4B4B]' : 'bg-[#FFC800]'}`} />
          {phase === 'live' ? `EN VIVO · ${fmt(elapsed)}` : 'LLAMANDO…'}
        </div>
        <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-xs font-extrabold text-white">
          <CourseFlag course={course.id} size={16} /> {LEVEL_LABEL[level]} · {useLlm ? 'IA' : 'Práctica'}
        </div>

        <div className="absolute inset-0 flex items-center justify-center pb-16">
          <motion.div
            animate={phase === 'ringing' ? { scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] } : speaking ? { y: [0, -4, 0] } : { y: 0 }}
            transition={{ duration: phase === 'ringing' ? 1.2 : 0.6, repeat: Infinity }}
          >
            <Avatar size={230} slots={slotsForOutfit(progress.equippedOutfit)} speaking={speaking} listening={rec.listening} />
          </motion.div>
        </div>

        {phase === 'ringing' && (
          <p className="absolute inset-x-0 bottom-24 text-center text-xl font-extrabold text-white">Llamando a Kiko…</p>
        )}

        {/* Subtítulos */}
        <AnimatePresence mode="wait">
          {lastAi && phase === 'live' && (
            <motion.div
              key={lastAi.text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute inset-x-4 bottom-4 mr-24 rounded-2xl bg-black/60 px-4 py-3 text-white sm:mr-32"
            >
              <p className="text-lg font-extrabold leading-snug">{lastAi.text}</p>
              {lastAi.translation && <p className="mt-0.5 text-sm font-bold text-white/70">{lastAi.translation}</p>}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tu cámara (simulada) */}
        <div
          className={`absolute bottom-4 right-4 flex h-28 w-20 flex-col items-center justify-center rounded-2xl border-2 bg-[#3A4560] sm:h-32 sm:w-24 ${
            rec.listening ? 'border-[#58CC02] shadow-[0_0_0_4px_rgba(88,204,2,0.35)]' : 'border-white/20'
          }`}
        >
          <span className="text-4xl">🙂</span>
          <span className="mt-1 text-[10px] font-extrabold text-white/70">{rec.listening ? 'Hablando…' : 'Tú'}</span>
        </div>
      </div>

      {/* Controles */}
      <div className="mt-5 flex items-center justify-center gap-4">
        {DEV_MODE && (
        <button
          onClick={() => {
            if (currentTurn) void handleUser(currentTurn.sample)
          }}
          disabled={!canTalk}
          title="Simular una respuesta correcta"
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#CE82FF] text-[#A568CC] disabled:opacity-40"
        >
          <Wand2 size={24} />
        </button>
        )}

        <div className="relative">
          {rec.listening && (
            <motion.span
              className="absolute inset-0 rounded-full bg-[#58CC02]"
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 1.1, repeat: Infinity }}
            />
          )}
          <button
            onClick={() => (rec.listening ? rec.stop() : rec.start())}
            disabled={!canTalk && !rec.listening}
            className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] text-white active:translate-y-1 active:border-b-2 disabled:opacity-40 ${
              rec.listening ? 'border-[#EA2B2B] bg-[#FF4B4B]' : 'border-[#58A700] bg-[#58CC02]'
            }`}
            aria-label="Hablar"
          >
            {rec.listening ? <Square size={30} fill="white" /> : <Mic size={36} strokeWidth={2.5} />}
          </button>
        </div>

        <button
          onClick={() => endCall(false)}
          className="flex h-14 w-14 items-center justify-center rounded-full border-b-4 border-[#EA2B2B] bg-[#FF4B4B] text-white active:translate-y-1 active:border-b-0"
          aria-label="Colgar"
        >
          <PhoneOff size={24} />
        </button>
      </div>
      <p className="mt-2 min-h-[24px] text-center text-sm font-bold text-[#6B6B6B]">
        {rec.error ?? (rec.listening ? rec.interim || 'Te escucho…' : busy ? (speaking ? 'Kiko está hablando…' : 'Kiko está pensando…') : 'Pulsa el micrófono para responder')}
      </p>

      {/* Ayudas: repetir, despacio y pista (gratis, no quitan XP) */}
      {phase === 'live' && lastAi && (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => void speak(lastAi.text, script.lang)}
            disabled={speaking}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 border-[#E5E5E5] px-3 py-1.5 text-sm font-extrabold text-[#1899D6] disabled:opacity-40"
          >
            <Repeat size={16} /> Repetir
          </button>
          <button
            onClick={() => void speak(lastAi.text, script.lang, 0.6)}
            disabled={speaking}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 border-[#E5E5E5] px-3 py-1.5 text-sm font-extrabold text-[#1899D6] disabled:opacity-40"
          >
            <Snail size={16} /> Despacio
          </button>
          {!useLlm && currentTurn && (
            <button
              onClick={() => setHintShown(turnRef.current)}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-b-4 border-[#E5E5E5] px-3 py-1.5 text-sm font-extrabold text-[#CC9A00]"
            >
              <Lightbulb size={16} /> Pista
            </button>
          )}
        </div>
      )}
      {phase === 'live' && !useLlm && currentTurn && hintShown === turnRef.current && (
        <div className="mx-auto mt-2 max-w-sm rounded-2xl bg-[#FFF5D6] px-4 py-2 text-center text-sm font-bold text-[#A07800]">
          <p>{currentTurn.hint}</p>
          <button
            onClick={() => void speak(currentTurn.sample, script.lang)}
            className="mt-1 font-extrabold underline decoration-dotted"
          >
            🔊 Ejemplo: «{currentTurn.sample}»
          </button>
        </div>
      )}

      {/* Respuesta escrita de respaldo */}
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          void handleUser(text)
          setText('')
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!canTalk}
          placeholder={course.callPlaceholder}
          className="flex-1 rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] px-4 py-3 font-bold outline-none focus:border-[#84D8FF] disabled:opacity-50"
        />
        <Button3D variant="blue" type="submit" disabled={!canTalk || !text.trim()} className="px-4" aria-label="Enviar">
          <Send size={20} />
        </Button3D>
      </form>

      {/* Transcripción */}
      <div className="mt-5 max-h-72 space-y-2 overflow-y-auto rounded-2xl border-2 border-[#E5E5E5] p-3">
        {messages.length === 0 && <p className="text-center text-sm font-bold text-[#6B6B6B]">La transcripción aparecerá aquí</p>}
        {messages.map((m, i) =>
          m.from === 'note' ? (
            <p key={i} className="flex items-center justify-center gap-1 text-center text-sm font-extrabold text-[#CC9A00]">
              <Lightbulb size={14} /> {m.text}
            </p>
          ) : (
            <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-3 py-2 font-bold ${
                  m.from === 'user' ? 'bg-[#DDF4FF] text-[#1899D6]' : 'border-2 border-[#E5E5E5] text-[#4B4B4B]'
                }`}
              >
                {m.text}
                {m.translation && <p className="text-xs font-bold text-[#6B6B6B]">{m.translation}</p>}
              </div>
            </div>
          ),
        )}
        <div ref={transcriptEnd} />
      </div>
    </div>
  )
}

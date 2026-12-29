import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSpeak } from '../../hooks/useSpeak'
import { sounds } from '../../lib/sounds'
import { AD_FUERZA, adsLeft, PLAN_DAYS, PLANS, useProgress } from '../../store/useProgress'
import { Avatar } from '../wardrobe/Avatar'
import { Button3D } from './Button3D'

/** Lo que dice Kiko en el anuncio (una línea en pantalla a la vez) */
const LINES = [
  '¡Hola! Soy Kiko. ¿Te quedaste sin fuerza?',
  'Con el plan Diamante, ningún ejercicio gasta fuerza.',
  'Aprende sin parar, todo lo que quieras.',
  '¡Y además te llevas todos los trajes completos!',
  'Gracias por ver este anuncio. ¡Aquí tienes tu fuerza!',
]
/** Voz grabada de cada línea (ElevenLabs, voz masculina); si no carga, se usa la voz del navegador */
const AUDIO = LINES.map((_, i) => `${import.meta.env.BASE_URL}audio/kiko-ad/${i + 1}.mp3`)

/** Videos de Kiko promocionando el plan Diamante, sin sonido (la voz va aparte); cada anuncio elige uno al azar.
 *  kiko-ad.mp4: dibujo plano (vidIQ) · kiko-ad-2.mp4: 3D (Canva). Si falla, se muestra el dibujo de Kiko. */
const VIDEOS = ['kiko-ad.mp4', 'kiko-ad-2.mp4'].map((f) => `${import.meta.env.BASE_URL}video/${f}`)

/** Reproduce un audio y espera a que termine; false si no se pudo reproducir */
function playClip(audio: HTMLAudioElement, src: string): Promise<boolean> {
  return new Promise((resolve) => {
    audio.src = src
    audio.onended = () => resolve(true)
    audio.onerror = () => resolve(false)
    audio.play().catch(() => resolve(false))
  })
}

/** Duración mínima del anuncio, aunque la voz termine antes */
const MIN_MS = 15000

/** Anuncio de Kiko a pantalla completa: verlo entero da fuerza gratis (unas pocas veces al día). */
/** onClose(rewarded): rewarded = se cobró la fuerza (o ya se había cobrado en este anuncio) */
export function KikoAd({ open, onClose }: { open: boolean; onClose: (rewarded: boolean) => void }) {
  const { progress, watchAd, buyPlan } = useProgress()
  const { speak, cancel, speaking: ttsSpeaking } = useSpeak()
  const [clipPlaying, setClipPlaying] = useState(false)
  const speaking = ttsSpeaking || clipPlaying
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [video, setVideo] = useState(VIDEOS[0])
  const [line, setLine] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [voiceDone, setVoiceDone] = useState(false)
  const [claimed, setClaimed] = useState(false)
  const run = useRef(0)
  const got = useRef(false)

  useEffect(() => {
    if (!open) return
    const id = ++run.current
    setLine(0)
    setElapsed(0)
    setVoiceDone(false)
    setClaimed(false)
    setVideoFailed(false)
    setVideo(VIDEOS[Math.floor(Math.random() * VIDEOS.length)])
    got.current = false
    const start = Date.now()
    const tick = window.setInterval(() => setElapsed(Math.min(MIN_MS, Date.now() - start)), 100)
    const audio = (audioRef.current ??= new Audio())
    ;(async () => {
      for (let i = 0; i < LINES.length; i++) {
        if (id !== run.current) return
        setLine(i)
        setClipPlaying(true)
        const ok = await playClip(audio, AUDIO[i])
        setClipPlaying(false)
        if (id !== run.current) return
        if (!ok) await speak(LINES[i], 'es-CO', 1, { male: true })
        await new Promise((r) => setTimeout(r, 250))
      }
      if (id === run.current) setVoiceDone(true)
    })()
    return () => {
      run.current++
      window.clearInterval(tick)
      audio.pause()
      audio.onended = audio.onerror = null
      setClipPlaying(false)
      cancel()
    }
  }, [open, speak, cancel])

  const done = voiceDone && elapsed >= MIN_MS
  const secondsLeft = Math.ceil((MIN_MS - elapsed) / 1000)
  const diamond = PLANS.diamante
  const canBuy = progress.gems >= diamond.cost

  /** Cobra la fuerza una sola vez por anuncio; devuelve si se cobró */
  const claim = () => {
    if (!claimed) {
      setClaimed(true)
      got.current = watchAd()
      if (got.current) sounds.correct()
    }
    return got.current
  }

  // En el body para que quede centrado en la pantalla aunque se abra desde la barra de arriba
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col items-center overflow-y-auto bg-gradient-to-b from-[#1CB0F6] to-[#1679A8] px-6 pb-6 pt-16 text-center text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute left-4 right-4 top-4 flex items-center gap-3">
            <span className="rounded-lg bg-white/20 px-2 py-1 text-xs font-extrabold uppercase">Anuncio</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
              <div className="h-full rounded-full bg-white transition-[width] duration-100" style={{ width: `${(elapsed / MIN_MS) * 100}%` }} />
            </div>
            <button
              onClick={() => {
                onClose(done ? claim() : false)
              }}
              className="text-white/80 hover:text-white"
              aria-label={done ? 'Cerrar' : 'Cerrar sin ganar la fuerza'}
              title={done ? 'Cerrar' : 'Si cierras ahora no ganas la fuerza'}
            >
              <X size={26} strokeWidth={3} />
            </button>
          </div>

          <div className="my-auto flex w-full flex-col items-center">
          {videoFailed ? (
            <>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-6xl" aria-hidden>
                💎
              </motion.div>
              <Avatar size={190} slots={{}} speaking={speaking} pose={done ? 'cheer' : line === 0 ? 'wave' : 'idle'} />
            </>
          ) : (
            <video
              key={video}
              src={video}
              autoPlay
              muted
              playsInline
              preload="auto"
              onError={() => setVideoFailed(true)}
              className="h-[40vh] max-h-[400px] w-auto rounded-3xl shadow-xl ring-4 ring-white/40"
              aria-hidden
            />
          )}

          <div className="mt-4 min-h-[5.5rem] max-w-sm">
            <AnimatePresence mode="wait">
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="rounded-2xl bg-white px-4 py-3 text-xl font-extrabold text-[#1679A8] shadow-lg"
              >
                {LINES[line]}
              </motion.p>
            </AnimatePresence>
          </div>

          {!done ? (
            <p className="mt-6 text-sm font-extrabold text-white/90">
              Mira el anuncio entero para ganar +{AD_FUERZA} ⚡{secondsLeft > 0 ? ` · ${secondsLeft} s` : ''}
            </p>
          ) : (
            <div className="mt-6 grid w-full max-w-sm gap-3">
              <Button3D
                variant="gold"
                onClick={() => {
                  onClose(claim())
                }}
              >
                {claimed ? 'Seguir' : `Cobrar +${AD_FUERZA} ⚡ gratis`}
              </Button3D>
              <Button3D
                variant="blue"
                disabled={!canBuy}
                onClick={() => {
                  const r = claim()
                  if (buyPlan('diamante')) onClose(true)
                  else if (r) onClose(true)
                }}
              >
                {canBuy ? `Activar Diamante ${PLAN_DAYS} días por ${diamond.cost} 💎` : `Diamante: ${diamond.cost} 💎 (tienes ${progress.gems})`}
              </Button3D>
              <p className="text-xs font-bold text-white/80">Te quedan {Math.max(0, adsLeft(progress) - (claimed ? 0 : 1))} anuncios con premio hoy.</p>
            </div>
          )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

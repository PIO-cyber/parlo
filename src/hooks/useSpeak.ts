import { useCallback, useEffect, useRef, useState } from 'react'

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null

/** Nombres de voces masculinas habituales (Windows/Edge, macOS, Android) */
const MALE = /\b(male|hombre|jorge|pablo|raul|raúl|alvaro|álvaro|gonzalo|diego|enrique|carlos|juan|jose|josé|tomas|tomás|andres|andrés|emilio|gerardo|lorenzo|alonso|mateo|jaime|eduardo|liam|federico|sergio|cristian)\b/i

function pickVoice(lang: string, male = false): SpeechSynthesisVoice | undefined {
  if (!synth) return undefined
  const voices = synth.getVoices()
  const prefix = lang.slice(0, 2).toLowerCase()
  if (male) {
    const men = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix) && MALE.test(v.name))
    const man =
      men.find((v) => v.lang.toLowerCase() === lang.toLowerCase() && /natural|online/i.test(v.name)) ??
      men.find((v) => /natural|online/i.test(v.name)) ??
      men.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
      men[0]
    if (man) return man
  }
  return (
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase() && /natural|online|google/i.test(v.name)) ??
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix))
  )
}

/** Síntesis de voz con estado `speaking` (para animar la boca del avatar). */
export function useSpeak() {
  const [speaking, setSpeaking] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const callId = useRef(0)

  useEffect(() => {
    // Chrome carga las voces de forma asíncrona
    synth?.getVoices()
    const onChange = () => synth?.getVoices()
    synth?.addEventListener?.('voiceschanged', onChange)
    return () => {
      synth?.removeEventListener?.('voiceschanged', onChange)
      synth?.cancel()
      window.clearTimeout(timer.current)
    }
  }, [])

  const speak = useCallback(
    (text: string, lang: string, rate = 0.95, opts: { male?: boolean } = {}) =>
      new Promise<void>((resolve) => {
        window.clearTimeout(timer.current)
        const id = ++callId.current
        const finish = () => {
          resolve()
          if (id !== callId.current) return // una locución más nueva ya tomó el control
          window.clearTimeout(timer.current)
          setSpeaking(false)
        }
        setSpeaking(true)
        // Plan B si no hay síntesis o se queda colgada: duración estimada
        const estimated = Math.min(12000, 900 + text.length * 70)
        timer.current = window.setTimeout(finish, synth ? estimated + 4000 : estimated)
        if (!synth) return
        synth.cancel()
        const u = new SpeechSynthesisUtterance(text)
        u.lang = lang
        u.rate = rate
        const voice = pickVoice(lang, opts.male)
        if (voice) u.voice = voice
        // Sin voz de hombre en el aparato: se baja el tono para que suene más grave
        if (opts.male && (!voice || !MALE.test(voice.name))) u.pitch = 0.7
        u.onend = finish
        u.onerror = finish
        synth.speak(u)
      }),
    [],
  )

  const cancel = useCallback(() => {
    callId.current++
    synth?.cancel()
    window.clearTimeout(timer.current)
    setSpeaking(false)
  }, [])

  return { speak, cancel, speaking, supported: Boolean(synth) }
}

import { useCallback, useEffect, useRef, useState } from 'react'

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  if (!synth) return undefined
  const voices = synth.getVoices()
  const prefix = lang.slice(0, 2).toLowerCase()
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
    (text: string, lang: string, rate = 0.95) =>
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
        const voice = pickVoice(lang)
        if (voice) u.voice = voice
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

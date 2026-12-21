import { useCallback, useEffect, useRef, useState } from 'react'

const getCtor = (): SpeechRecognitionCtor | undefined =>
  typeof window === 'undefined' ? undefined : window.SpeechRecognition ?? window.webkitSpeechRecognition

export const speechRecognitionSupported = () => Boolean(getCtor())

const ERRORS: Record<string, string> = {
  'not-allowed': 'Permiso de micrófono denegado. Actívalo desde el candado que hay junto a la dirección de la página.',
  'service-not-allowed': 'El reconocimiento de voz no está disponible aquí.',
  'no-speech': 'No te escuché. Inténtalo de nuevo.',
  'audio-capture': 'No se encontró ningún micrófono.',
  network: 'El reconocimiento de voz necesita conexión a internet en este navegador.',
}

/**
 * Envoltorio de SpeechRecognition. `onFinal` recibe todas las alternativas
 * reconocidas para poder comparar con tolerancia.
 */
export function useSpeechRecognition(lang: string, onFinal: (alternatives: string[]) => void) {
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recRef = useRef<SpeechRecognitionLike | null>(null)
  const onFinalRef = useRef(onFinal)
  onFinalRef.current = onFinal
  const supported = speechRecognitionSupported()

  const stop = useCallback(() => {
    recRef.current?.stop()
  }, [])

  const start = useCallback(() => {
    const Ctor = getCtor()
    if (!Ctor) {
      setError('Tu navegador no soporta reconocimiento de voz (prueba Chrome o Edge).')
      return
    }
    recRef.current?.abort()
    const rec = new Ctor()
    rec.lang = lang
    rec.interimResults = true
    rec.continuous = false
    rec.maxAlternatives = 5
    setError(null)
    setInterim('')
    rec.onstart = () => setListening(true)
    rec.onresult = (e) => {
      let text = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const result = e.results[i]
        if (result.isFinal) {
          const alts: string[] = []
          for (let a = 0; a < result.length; a++) alts.push(result[a].transcript)
          setInterim(alts[0] ?? '')
          onFinalRef.current(alts)
        } else {
          text += result[0].transcript
        }
      }
      if (text) setInterim(text)
    }
    rec.onerror = (e) => {
      if (e.error !== 'aborted') setError(ERRORS[e.error] ?? `Error de voz: ${e.error}`)
      setListening(false)
    }
    rec.onend = () => setListening(false)
    recRef.current = rec
    try {
      rec.start()
    } catch {
      setError('No se pudo iniciar el micrófono.')
    }
  }, [lang])

  useEffect(() => () => recRef.current?.abort(), [])

  return { supported, listening, interim, error, start, stop, setInterim }
}

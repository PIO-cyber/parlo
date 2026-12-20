// Efectos de sonido sintetizados con Web Audio API: sin archivos de audio.
let ctx: AudioContext | null = null

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext ?? window.webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(freq: number, start: number, duration: number, type: OscillatorType = 'sine', volume = 0.18, slideTo?: number) {
  const ac = audio()
  if (!ac) return
  const t0 = ac.currentTime + start
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration)
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
  osc.connect(gain).connect(ac.destination)
  osc.start(t0)
  osc.stop(t0 + duration + 0.05)
}

export const sounds = {
  click() {
    tone(660, 0, 0.06, 'triangle', 0.08)
  },
  correct() {
    tone(659.25, 0, 0.12, 'sine', 0.2) // E5
    tone(987.77, 0.1, 0.22, 'sine', 0.2) // B5
  },
  wrong() {
    tone(220, 0, 0.18, 'sawtooth', 0.09, 160)
    tone(180, 0.15, 0.25, 'sawtooth', 0.09, 110)
  },
  fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5]
    notes.forEach((f, i) => tone(f, i * 0.11, 0.25, 'triangle', 0.18))
    tone(1046.5, 0.5, 0.6, 'sine', 0.16)
    tone(1318.5, 0.5, 0.6, 'sine', 0.1)
  },
  piece() {
    ;[880, 1108.73, 1318.51, 1760].forEach((f, i) => tone(f, i * 0.07, 0.18, 'sine', 0.12))
  },
  ring() {
    tone(440, 0, 0.35, 'sine', 0.1)
    tone(480, 0, 0.35, 'sine', 0.1)
  },
  hangup() {
    tone(480, 0, 0.15, 'sine', 0.12, 300)
  },
}

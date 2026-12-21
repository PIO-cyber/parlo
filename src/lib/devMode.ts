/**
 * Las herramientas de prueba (Dev) solo se muestran:
 * - al trabajar en local (`npm run dev`), o
 * - al abrir la web con `?dev=1` (se recuerda mientras dure la pestaña).
 */
const KEY = 'parlo-dev'

function detect(): boolean {
  if (import.meta.env.DEV) return true
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.has('dev')) {
      if (params.get('dev') === '0') sessionStorage.removeItem(KEY)
      else sessionStorage.setItem(KEY, '1')
    }
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export const DEV_MODE = detect()

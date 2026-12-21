/** Recordatorio diario con notificaciones del navegador. */

export const notificationsSupported = () => typeof window !== 'undefined' && 'Notification' in window

export async function askNotificationPermission(): Promise<boolean> {
  if (!notificationsSupported()) return false
  if (Notification.permission === 'granted') return true
  if (Notification.permission === 'denied') return false
  return (await Notification.requestPermission()) === 'granted'
}

export async function showNotification(title: string, body: string) {
  if (!notificationsSupported() || Notification.permission !== 'granted') return
  const icon = `${import.meta.env.BASE_URL}icon-192.png`
  try {
    // En Android solo funcionan las notificaciones lanzadas desde el service worker
    const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : undefined
    if (reg) return void (await reg.showNotification(title, { body, icon, badge: icon, tag: 'parlo-daily' }))
    new Notification(title, { body, icon, tag: 'parlo-daily' })
  } catch {
    /* el navegador no permitió mostrarla */
  }
}

/** Minutos desde medianoche de una hora "HH:MM". */
export const minutesOf = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

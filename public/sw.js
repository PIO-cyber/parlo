// Service worker de Kiko - Juega y aprende: hace la app instalable y muestra el recordatorio diario.
// No guarda nada en caché: la app siempre se carga desde la red.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

// Al tocar la notificación, abre (o enfoca) la app
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) if ('focus' in client) return client.focus()
      return self.clients.openWindow(self.registration.scope)
    }),
  )
})

// Recordatorio que llega con la app cerrada (Web Push, lo manda la función send-reminders de Supabase)
self.addEventListener('push', (event) => {
  let data = {}
  try {
    data = event.data ? event.data.json() : {}
  } catch {
    data = { body: event.data ? event.data.text() : '' }
  }
  const icon = new URL('icon-192.png', self.registration.scope).href
  event.waitUntil(
    self.registration.showNotification(data.title || '🦊 Kiko te espera', {
      body: data.body || 'Una lección y cumples tu meta de hoy.',
      icon,
      badge: icon,
      tag: 'parlo-daily',
    }),
  )
})

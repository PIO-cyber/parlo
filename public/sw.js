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

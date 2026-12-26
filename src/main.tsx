import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { rememberInvite } from './lib/invite'
import './index.css'
import { AccountProvider } from './store/useAccount'
import { LeagueProvider } from './store/useLeague'
import { ProgressProvider } from './store/useProgress'

// Enlace de invitación de un amigo (?amigo=CÓDIGO): se guarda para cuando abra la pestaña Liga
rememberInvite()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Si el celular pide menos movimiento, las animaciones se suavizan */}
    <MotionConfig reducedMotion="user">
    <ProgressProvider>
      <AccountProvider>
        <LeagueProvider>
          <App />
        </LeagueProvider>
      </AccountProvider>
    </ProgressProvider>
  </MotionConfig>
  </StrictMode>,
)

// Service worker: permite instalar Kiko - Juega y aprende como app y mostrar el recordatorio diario
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
  })
}

import { useEffect, useState } from 'react'
import { pushSupported, subscribePush, unsubscribePush } from '../lib/push'
import { useAccount } from '../store/useAccount'
import { useProgress } from '../store/useProgress'

/** Con cuenta, el recordatorio también llega con la app cerrada: mantiene la suscripción al día con la hora elegida. */
export function usePushReminder(): boolean {
  const { user } = useAccount()
  const { progress } = useProgress()
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (!user || !pushSupported()) return setActive(false)
    if (progress.reminder) void subscribePush(user.id, progress.reminder).then(setActive)
    else void unsubscribePush().then(() => setActive(false))
  }, [user, progress.reminder])
  return active
}

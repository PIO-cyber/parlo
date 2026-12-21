import { useEffect, useRef } from 'react'
import { minutesOf, showNotification } from '../lib/reminder'
import { dayKey, useProgress, xpToday } from '../store/useProgress'

/** Lanza el recordatorio diario si ya pasó la hora elegida y la meta no está cumplida. */
export function useDailyReminder() {
  const { progress, markReminderSent } = useProgress()
  const ref = useRef(progress)
  ref.current = progress

  useEffect(() => {
    const check = () => {
      const p = ref.current
      if (!p.reminder || p.reminderSentDay === dayKey()) return
      if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
      const now = new Date()
      if (now.getHours() * 60 + now.getMinutes() < minutesOf(p.reminder)) return
      if (xpToday(p) >= p.dailyGoal) return
      markReminderSent()
      const left = p.dailyGoal - xpToday(p)
      void showNotification(
        p.streak > 0 ? `🔥 ¡No pierdas tu racha de ${p.streak} ${p.streak === 1 ? 'día' : 'días'}!` : '🦊 Kiko te espera',
        `Te faltan ${left} XP para tu meta de hoy. Una lección y listo.`,
      )
    }
    check()
    const id = window.setInterval(check, 30_000)
    return () => window.clearInterval(id)
  }, [markReminderSent])
}

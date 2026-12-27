import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

/** Número que cuenta hasta su nuevo valor y da un saltito cuando cambia. */
export function AnimatedNumber({ value, className = '' }: { value: number; className?: string }) {
  const mv = useMotionValue(value)
  const text = useTransform(mv, (v) => Math.round(v).toString())
  const prev = useRef(value)
  const up = value > prev.current
  useEffect(() => {
    const c = animate(mv, value, { duration: Math.min(1.2, 0.3 + Math.abs(value - prev.current) / 200), ease: 'easeOut' })
    prev.current = value
    return c.stop
  }, [value, mv])
  return (
    <motion.span
      key={value}
      initial={{ scale: up ? 1.35 : 0.8 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 12 }}
      className={`inline-block tabular-nums ${className}`}
    >
      {text}
    </motion.span>
  )
}

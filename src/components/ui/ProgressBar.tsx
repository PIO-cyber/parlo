import { motion } from 'framer-motion'

export function ProgressBar({ value, color = '#58CC02', height = 16 }: { value: number; color?: string; height?: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100
  return (
    <div className="w-full overflow-hidden rounded-full bg-[#E5E5E5]" style={{ height }}>
      <motion.div
        className="relative h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
      >
        {/* brillo superior */}
        <div className="absolute left-2 right-2 top-[3px] h-[30%] rounded-full bg-white/30" />
      </motion.div>
    </div>
  )
}

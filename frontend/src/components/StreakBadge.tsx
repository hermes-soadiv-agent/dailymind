import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StreakBadgeProps {
  count: number
  size?: 'sm' | 'md' | 'lg'
  showAnimation?: boolean
}

export const StreakBadge: React.FC<StreakBadgeProps> = ({
  count,
  size = 'md',
  showAnimation = false,
}) => {
  const sizeClasses = {
    sm: 'text-lg px-2 py-1',
    md: 'text-xl px-3 py-1.5',
    lg: 'text-2xl px-4 py-2',
  }

  return (
    <motion.div
      className={cn(
        'inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white font-bold shadow-lg',
        sizeClasses[size],
        showAnimation && 'animate-glow'
      )}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 10 }}
    >
      <span className="text-xl">🔥</span>
      <span>{count}</span>
      <span className="text-sm font-normal opacity-90">
        day{count !== 1 ? 's' : ''}
      </span>
    </motion.div>
  )
}
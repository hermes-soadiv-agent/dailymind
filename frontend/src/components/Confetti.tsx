import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ConfettiPiece {
  id: number
  x: number
  y: number
  color: string
  size: number
  rotation: number
  delay: number
}

interface ConfettiProps {
  trigger: boolean
  duration?: number
  pieceCount?: number
}

const colors = [
  '#9B8EA8',
  '#7CB342',
  '#FFC107',
  '#FF7043',
  '#5C6BC0',
  '#E8E3EC',
]

export const Confetti: React.FC<ConfettiProps> = ({
  trigger,
  duration = 3000,
  pieceCount = 50,
}) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    if (trigger) {
      const newPieces: ConfettiPiece[] = []
      for (let i = 0; i < pieceCount; i++) {
        newPieces.push({
          id: i,
          x: Math.random() * 100,
          y: -10,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 8 + 4,
          rotation: Math.random() * 360,
          delay: Math.random() * 0.5,
        })
      }
      setPieces(newPieces)

      const timer = setTimeout(() => {
        setPieces([])
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [trigger, duration, pieceCount])

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {pieces.map((piece) => (
          <motion.div
            key={piece.id}
            className={cn('absolute rounded-full')}
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              width: piece.size,
              height: piece.size,
              backgroundColor: piece.color,
            }}
            initial={{ opacity: 1, y: -10, rotate: 0 }}
            animate={{
              opacity: 0,
              y: '100vh',
              rotate: piece.rotation + 720,
            }}
            transition={{
              duration: duration / 1000,
              delay: piece.delay,
              ease: 'easeOut',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
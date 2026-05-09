import React from 'react'
import { motion } from 'framer-motion'
import { Card } from './ui/card'
import { Badge } from './ui/badge'

interface QuestionCardProps {
  question: string
  date?: string
  variant?: 'default' | 'compact'
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  date,
  variant = 'default',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`relative overflow-hidden ${variant === 'compact' ? 'p-4' : 'p-8'}`}>
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-accent-light rounded-l-2xl" />
        <div className="pl-4">
          {date && (
            <p className="text-text-secondary text-sm mb-2">{date}</p>
          )}
          <p
            className={`font-heading text-text leading-relaxed ${
              variant === 'compact' ? 'text-lg' : 'text-2xl'
            }`}
          >
            {question}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Badge variant="default">Today's Question</Badge>
        </div>
      </Card>
    </motion.div>
  )
}
import React from 'react'
import { motion } from 'framer-motion'
import { cn, getMoodEmoji } from '@/lib/utils'

interface MoodSelectorProps {
  selectedMood: string | null
  onSelectMood: (mood: 'seed' | 'neutral' | 'calm' | 'happy' | 'joyful') => void
}

const moods = [
  { value: 'seed', emoji: '🌱', label: 'Seed' },
  { value: 'neutral', emoji: '😶', label: 'Neutral' },
  { value: 'calm', emoji: '😐', label: 'Calm' },
  { value: 'happy', emoji: '😊', label: 'Happy' },
  { value: 'joyful', emoji: '😄', label: 'Joyful' },
]

export const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedMood,
  onSelectMood,
}) => {
  return (
    <div className="flex items-center justify-center gap-4">
      {moods.map((mood, index) => (
        <motion.button
          key={mood.value}
          onClick={() => onSelectMood(mood.value as 'seed' | 'neutral' | 'calm' | 'happy' | 'joyful')}
          className={cn(
            'flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-200',
            selectedMood === mood.value
              ? 'bg-accent-light scale-110'
              : 'hover:bg-accent-light/50'
          )}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-3xl">{mood.emoji}</span>
          <span className="text-xs text-text-secondary">{mood.label}</span>
        </motion.button>
      ))}
    </div>
  )
}
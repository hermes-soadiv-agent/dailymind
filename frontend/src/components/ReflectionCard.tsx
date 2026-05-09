import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { cn, formatDate, formatRelativeTime, getMoodEmoji, getMoodLabel } from '@/lib/utils'

interface ReflectionCardProps {
  reflection: {
    id: number
    questionText: string
    content: string
    mood: string
    createdAt: string
  }
  onEdit?: (id: number) => void
  onDelete?: (id: number) => void
}

export const ReflectionCard: React.FC<ReflectionCardProps> = ({
  reflection,
  onEdit,
  onDelete,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const previewContent =
    reflection.content.length > 150
      ? reflection.content.slice(0, 150) + '...'
      : reflection.content

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      layout
    >
      <Card className="p-4 hover:shadow-md transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <p className="font-heading text-lg text-text mb-1">
              {reflection.questionText}
            </p>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <span>{formatRelativeTime(reflection.createdAt)}</span>
              <span>•</span>
              <span>{formatDate(reflection.createdAt)}</span>
            </div>
          </div>
          <Badge variant={reflection.mood as 'seed' | 'neutral' | 'calm' | 'happy' | 'joyful'}>
            {getMoodEmoji(reflection.mood)} {getMoodLabel(reflection.mood)}
          </Badge>
        </div>

        {/* Content */}
        <div className="mb-3">
          <p className="text-text-secondary leading-relaxed">
            {isExpanded ? reflection.content : previewContent}
          </p>
          {reflection.content.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1 text-accent text-sm mt-2 hover:text-accent-hover"
            >
              {isExpanded ? (
                <>
                  Show less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Read more <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-3 border-t border-border">
          <button
            onClick={() => onEdit?.(reflection.id)}
            className="text-sm text-text-secondary hover:text-accent transition-colors"
          >
            Edit
          </button>
          <span className="text-text-secondary">|</span>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="text-sm text-text-secondary hover:text-red-500 transition-colors"
          >
            Delete
          </button>
        </div>

        {/* Delete confirmation */}
        <AnimatePresence>
          {showDeleteConfirm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 p-3 bg-red-50 rounded-lg"
            >
              <p className="text-sm text-red-600 mb-2">
                Are you sure you want to delete this reflection?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onDelete?.(reflection.id)
                    setShowDeleteConfirm(false)
                  }}
                  className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1 bg-accent-light text-text text-sm rounded-lg hover:bg-accent/20"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  )
}
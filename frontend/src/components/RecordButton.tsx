import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RecordButtonProps {
  isRecording: boolean
  duration: number
  maxDuration: number
  onStartRecording: () => void
  onStopRecording: () => void
  disabled?: boolean
}

export const RecordButton: React.FC<RecordButtonProps> = ({
  isRecording,
  duration,
  maxDuration,
  onStartRecording,
  onStopRecording,
  disabled = false,
}) => {
  const [waveformData, setWaveformData] = useState<number[]>(new Array(20).fill(0.1))

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        setWaveformData((prev) => {
          const newData = [...prev.slice(1), Math.random() * 0.8 + 0.2]
          return newData
        })
      }, 100)
      return () => clearInterval(interval)
    } else {
      setWaveformData(new Array(20).fill(0.1))
    }
  }, [isRecording])

  const progress = (duration / maxDuration) * 100

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        {/* Breathing ring */}
        <motion.div
          className={cn(
            'absolute inset-0 rounded-full border-2 border-accent',
            isRecording && 'animate-breathe'
          )}
          style={{ transform: 'scale(1.15)' }}
        />

        {/* Waveform visualization */}
        <div className="absolute inset-0 flex items-center justify-center gap-1">
          {waveformData.map((height, i) => (
            <motion.div
              key={i}
              className="w-1 bg-accent rounded-full"
              animate={{
                height: isRecording ? `${height * 40}px` : '4px',
              }}
              transition={{ duration: 0.1 }}
            />
          ))}
        </div>

        {/* Main button */}
        <motion.button
          onClick={isRecording ? onStopRecording : onStartRecording}
          disabled={disabled}
          className={cn(
            'relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300',
            'bg-accent text-white shadow-lg',
            isRecording
              ? 'bg-red-500 hover:bg-red-600 animate-glow'
              : 'hover:bg-accent-hover',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
          whileTap={{ scale: 0.95 }}
        >
          {isRecording ? (
            <MicOff className="w-10 h-10" />
          ) : (
            <Mic className="w-10 h-10" />
          )}
        </motion.button>

        {/* Progress ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray={`${2 * Math.PI * 44}`}
            strokeDashoffset={`${2 * Math.PI * 44 * (1 - progress / 100)}`}
            className="text-accent-light transition-all duration-100"
          />
        </svg>
      </div>

      {/* Duration text */}
      <div className="text-center">
        <p className="text-text-secondary text-sm">
          {isRecording ? (
            <>
              <span className="font-mono text-lg text-text">{formatDuration(duration)}</span>
              <span className="mx-2">/</span>
              {formatDuration(maxDuration)}
            </>
          ) : (
            'Tap to record'
          )}
        </p>
      </div>
    </div>
  )
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
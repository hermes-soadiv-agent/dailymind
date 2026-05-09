import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Card } from './ui/card'
import { cn, getMoodColor } from '@/lib/utils'

interface MoodChartProps {
  data: Array<{ date: string; mood: number }>
  days?: number
}

export const MoodChart: React.FC<MoodChartProps> = ({ data, days = 30 }) => {
  const chartData = useMemo(() => {
    const today = new Date()
    const result: Array<{ date: string; mood: number; day: number }> = []

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const entry = data.find((d) => d.date === dateStr)
      result.push({
        date: dateStr,
        mood: entry?.mood || 0,
        day: i,
      })
    }

    return result
  }, [data, days])

  const maxMood = 5
  const chartHeight = 120
  const chartWidth = 100

  const linePath = useMemo(() => {
    const points = chartData
      .filter((d) => d.mood > 0)
      .map((d, i, arr) => {
        const x = (i / (arr.length - 1 || 1)) * chartWidth
        const y = chartHeight - (d.mood / maxMood) * chartHeight
        return `${x},${y}`
      })
      .join(' ')

    return points ? `M${points.replace(/,/g, ' ')}` : ''
  }, [chartData])

  const areaPath = useMemo(() => {
    if (!linePath) return ''
    const points = chartData.filter((d) => d.mood > 0)
    if (points.length === 0) return ''
    const firstX = 0
    const lastX = chartWidth
    return `${linePath} L${lastX},${chartHeight} L${firstX},${chartHeight} Z`
  }, [chartData, linePath])

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-lg font-semibold">Mood Trends</h3>
        <span className="text-text-secondary text-sm">Last {days} days</span>
      </div>

      <div className="relative h-[120px]">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Gradient fill */}
          <defs>
            <linearGradient id="moodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9B8EA8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#9B8EA8" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 1, 2, 3, 4, 5].map((level) => (
            <line
              key={level}
              x1="0"
              y1={chartHeight - (level / maxMood) * chartHeight}
              x2={chartWidth}
              y2={chartHeight - (level / maxMood) * chartHeight}
              stroke="#E8E3EC"
              strokeDasharray="2,2"
            />
          ))}

          {/* Area under line */}
          {areaPath && (
            <motion.path
              d={areaPath}
              fill="url(#moodGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
          )}

          {/* Line */}
          {linePath && (
            <motion.path
              d={linePath}
              fill="none"
              stroke="#9B8EA8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          )}

          {/* Data points */}
          {chartData
            .filter((d) => d.mood > 0)
            .map((d, i) => {
              const points = chartData.filter((p) => p.mood > 0)
              const x = (i / (points.length - 1 || 1)) * chartWidth
              const y = chartHeight - (d.mood / maxMood) * chartHeight
              return (
                <motion.circle
                  key={d.date}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={getMoodColor(getMoodLabelFromValue(d.mood))}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                />
              )
            })}
        </svg>

        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-text-secondary">
          <span>5</span>
          <span>3</span>
          <span>1</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 text-xs text-text-secondary">
        <span>🌱 Seed</span>
        <span>😶 Neutral</span>
        <span>😐 Calm</span>
        <span>😊 Happy</span>
        <span>😄 Joyful</span>
      </div>
    </Card>
  )
}

function getMoodLabelFromValue(mood: number): string {
  const labels = ['', 'seed', 'neutral', 'calm', 'happy', 'joyful']
  return labels[Math.round(mood)] || 'neutral'
}
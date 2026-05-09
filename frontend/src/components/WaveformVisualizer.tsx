import React, { useEffect, useRef } from 'react'

interface WaveformVisualizerProps {
  audioData: number[]
  isRecording: boolean
  width?: number
  height?: number
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({
  audioData,
  isRecording,
  width = 300,
  height = 60,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw center line
    ctx.strokeStyle = '#E8E3EC'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(0, height / 2)
    ctx.lineTo(width, height / 2)
    ctx.stroke()

    if (audioData.length === 0) return

    // Draw waveform
    const barWidth = width / audioData.length
    const centerY = height / 2

    ctx.fillStyle = isRecording ? '#9B8EA8' : '#B8A9C9'

    audioData.forEach((value, index) => {
      const barHeight = value * (height / 2) * 0.9
      const x = index * barWidth
      const y = centerY - barHeight / 2

      ctx.beginPath()
      ctx.roundRect(x, y, barWidth - 2, barHeight, 2)
      ctx.fill()
    })
  }, [audioData, isRecording, width, height])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="w-full rounded-lg"
    />
  )
}
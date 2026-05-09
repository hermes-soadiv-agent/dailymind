import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date()
  const d = new Date(date)
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(date)
}

export function getMoodEmoji(mood: string): string {
  const emojis: Record<string, string> = {
    seed: '🌱',
    neutral: '😶',
    calm: '😐',
    happy: '😊',
    joyful: '😄',
  }
  return emojis[mood] || '😐'
}

export function getMoodColor(mood: string): string {
  const colors: Record<string, string> = {
    seed: '#7CB342',
    neutral: '#9E9E9E',
    calm: '#5C6BC0',
    happy: '#FFC107',
    joyful: '#FF7043',
  }
  return colors[mood] || '#9E9E9E'
}

export function getMoodLabel(mood: string): string {
  const labels: Record<string, string> = {
    seed: 'Seed',
    neutral: 'Neutral',
    calm: 'Calm',
    happy: 'Happy',
    joyful: 'Joyful',
  }
  return labels[mood] || 'Neutral'
}
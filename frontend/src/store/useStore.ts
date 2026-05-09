import { defineStore } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export interface Reflection {
  id?: number
  userId: string
  questionId: string
  questionText: string
  content: string
  audioUrl?: string
  mood: 'seed' | 'neutral' | 'calm' | 'happy' | 'joyful'
  createdAt: string
  updatedAt: string
}

export interface Insight {
  date: string
  mood: number
  reflectionCount: number
}

interface StoreState {
  user: User | null
  currentQuestion: {
    id: string
    text: string
  } | null
  todayReflection: Reflection | null
  streak: number
  weeklyInsights: Insight[]
  monthlyInsights: Insight[]
  theme: 'light' | 'dark'
  
  setUser: (user: User | null) => void
  setCurrentQuestion: (question: { id: string; text: string } | null) => void
  setTodayReflection: (reflection: Reflection | null) => void
  setStreak: (streak: number) => void
  setWeeklyInsights: (insights: Insight[]) => void
  setMonthlyInsights: (insights: Insight[]) => void
  setTheme: (theme: 'light' | 'dark') => void
  logout: () => void
}

export const useStore = defineStore<StoreState>(
  'dailymind-store',
  {
    defaults: {
      user: null,
      currentQuestion: null,
      todayReflection: null,
      streak: 0,
      weeklyInsights: [],
      monthlyInsights: [],
      theme: 'light',
    },
    actions: (state) => ({
      setUser: (user) => { state.user = user },
      setCurrentQuestion: (question) => { state.currentQuestion = question },
      setTodayReflection: (reflection) => { state.todayReflection = reflection },
      setStreak: (streak) => { state.streak = streak },
      setWeeklyInsights: (insights) => { state.weeklyInsights = insights },
      setMonthlyInsights: (insights) => { state.monthlyInsights = insights },
      setTheme: (theme) => { state.theme = theme },
      logout: () => {
        state.user = null
        state.currentQuestion = null
        state.todayReflection = null
        state.streak = 0
        state.weeklyInsights = []
        state.monthlyInsights = []
      },
    }),
  },
  {
    name: 'dailymind-storage',
    persist: true,
  }
)
import client from './client'

export interface WeeklyInsight {
  date: string
  mood: number
  reflectionCount: number
}

export interface MonthlyInsight {
  date: string
  mood: number
  reflectionCount: number
}

export const getWeeklyInsights = async (): Promise<WeeklyInsight[]> => {
  const response = await client.get('/insights/weekly')
  return response.data
}

export const getMonthlyInsights = async (): Promise<MonthlyInsight[]> => {
  const response = await client.get('/insights/monthly')
  return response.data
}

export const getStreak = async (): Promise<{ current: number; longest: number }> => {
  const response = await client.get('/insights/streak')
  return response.data
}
import client from './client'

export interface TodayQuestion {
  id: string
  text: string
}

export const getTodayQuestion = async (): Promise<TodayQuestion> => {
  const response = await client.get('/question/today')
  return response.data
}
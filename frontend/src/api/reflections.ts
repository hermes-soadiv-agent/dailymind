import client from './client'
import { Reflection } from '@/store/useStore'

export interface CreateReflectionData {
  questionId: string
  questionText: string
  content: string
  audioUrl?: string
  mood: 'seed' | 'neutral' | 'calm' | 'happy' | 'joyful'
}

export const getReflections = async (params?: {
  limit?: number
  offset?: number
  mood?: string
}): Promise<Reflection[]> => {
  const response = await client.get('/reflections', { params })
  return response.data
}

export const getReflection = async (id: string): Promise<Reflection> => {
  const response = await client.get(`/reflections/${id}`)
  return response.data
}

export const createReflection = async (
  data: CreateReflectionData
): Promise<Reflection> => {
  const response = await client.post('/reflections', data)
  return response.data
}

export const updateReflection = async (
  id: string,
  data: Partial<CreateReflectionData>
): Promise<Reflection> => {
  const response = await client.put(`/reflections/${id}`, data)
  return response.data
}

export const deleteReflection = async (id: string): Promise<void> => {
  await client.delete(`/reflections/${id}`)
}
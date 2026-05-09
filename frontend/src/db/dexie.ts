import Dexie, { Table } from 'dexie'

export interface ReflectionRecord {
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

export interface UserRecord {
  id: string
  email: string
  name: string
  createdAt: string
}

class DailyMindDB extends Dexie {
  reflections!: Table<ReflectionRecord, number>
  users!: Table<UserRecord, string>

  constructor() {
    super('dailymind')
    this.version(1).stores({
      reflections: '++id, userId, questionId, mood, createdAt',
      users: 'id, email',
    })
  }
}

export const db = new DailyMindDB()
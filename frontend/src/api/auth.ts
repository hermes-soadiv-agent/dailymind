import client from './client'

export interface MagicLinkRequest {
  email: string
}

export interface VerifyResponse {
  token: string
  user: {
    id: string
    email: string
    name: string
  }
}

export const sendMagicLink = async (email: string): Promise<void> => {
  await client.post('/auth/magic-link', { email })
}

export const verifyToken = async (token: string): Promise<VerifyResponse> => {
  const response = await client.get('/auth/verify', {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.data
}
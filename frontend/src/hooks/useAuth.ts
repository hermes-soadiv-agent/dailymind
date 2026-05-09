import { useState, useCallback, useEffect } from 'react'
import { useStore } from '@/store/useStore'
import { sendMagicLink, verifyToken } from '@/api/auth'

interface UseAuthReturn {
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  sendMagicLinkEmail: (email: string) => Promise<void>
  verifyEmailToken: (token: string) => Promise<boolean>
  logout: () => void
}

export function useAuth(): UseAuthReturn {
  const { user, setUser, logout: storeLogout } = useStore()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMagicLinkEmail = useCallback(async (email: string) => {
    setIsLoading(true)
    setError(null)
    try {
      await sendMagicLink(email)
    } catch (err) {
      setError('Failed to send magic link. Please try again.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const verifyEmailToken = useCallback(async (token: string): Promise<boolean> => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await verifyToken(token)
      localStorage.setItem('dailymind_token', response.token)
      setUser(response.user)
      return true
    } catch (err) {
      setError('Invalid or expired token. Please try again.')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [setUser])

  const logout = useCallback(() => {
    localStorage.removeItem('dailymind_token')
    storeLogout()
  }, [storeLogout])

  // Check for existing token on mount
  useEffect(() => {
    const token = localStorage.getItem('dailymind_token')
    if (token && !user) {
      verifyEmailToken(token).catch(() => {
        localStorage.removeItem('dailymind_token')
      })
    }
  }, [user, verifyEmailToken])

  return {
    isAuthenticated: !!user,
    isLoading,
    error,
    sendMagicLinkEmail,
    verifyEmailToken,
    logout,
  }
}
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1'

export type Profile = {
  first_name: string
  age_band: string
  country: string
  employment_statuses: string[]
  income_range: string
  pay_frequency: string
  base_currency: string
  primary_goal: string
  onboarding_step: number
  onboarding_completed: boolean
  theme: 'light' | 'dark'
}

export type User = {
  id: string
  email: string
  profile: Profile
}

type AuthContextValue = {
  user: User | null
  loading: boolean
  accessToken: string | null
  authNotice: string
  login: (email: string, password: string) => Promise<User>
  register: (email: string, password: string) => Promise<User>
  logout: () => Promise<void>
  refreshUser: () => Promise<User | null>
  refreshAccessToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function readJson(response: Response) {
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = data.error?.message ?? 'Something went wrong.'
    throw new Error(message)
  }
  return data
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [authNotice, setAuthNotice] = useState('')
  const refreshInFlight = useRef<Promise<string | null> | null>(null)

  const refreshAccessToken = useCallback(async () => {
    if (!refreshInFlight.current) {
      refreshInFlight.current = (async () => {
        const response = await fetch(`${apiBaseUrl}/auth/refresh/`, {
          method: 'POST',
          credentials: 'include',
        })
        const data = await readJson(response)
        setAccessToken(data.access)
        return data.access as string
      })().catch(() => {
        setAccessToken(null)
        setUser(null)
        return null
      }).finally(() => {
        refreshInFlight.current = null
      })
    }
    return refreshInFlight.current
  }, [])

  const refreshUser = useCallback(async () => {
    try {
      const access = await refreshAccessToken()
      if (!access) {
        setLoading(false)
        return null
      }
      const me = await fetch(`${apiBaseUrl}/auth/me/`, {
        headers: { Authorization: `Bearer ${access}` },
        credentials: 'include',
      })
      const meData = await readJson(me)
      setUser(meData.user)
      setLoading(false)
      return meData.user as User
    } catch {
      setAccessToken(null)
      setUser(null)
      setLoading(false)
      return null
    }
  }, [refreshAccessToken])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refreshUser()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [refreshUser])

  const login = async (email: string, password: string) => {
    const response = await fetch(`${apiBaseUrl}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    })
    const data = await readJson(response)
    setAuthNotice('')
    setAccessToken(data.access)
    setUser(data.user)
    return data.user as User
  }

  const register = async (email: string, password: string) => {
    const response = await fetch(`${apiBaseUrl}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    })
    const data = await readJson(response)
    setAuthNotice('')
    setAccessToken(data.access)
    setUser(data.user)
    return data.user as User
  }

  const logout = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/auth/logout/`, {
        method: 'POST',
        credentials: 'include',
      })
      await readJson(response)
      setAuthNotice('')
    } catch {
      setAuthNotice('You are signed out on this device, but the server could not confirm sign-out.')
    } finally {
      setAccessToken(null)
      setUser(null)
    }
  }

  const value = useMemo(
    () => ({ user, loading, accessToken, authNotice, login, register, logout, refreshUser, refreshAccessToken }),
    [user, loading, accessToken, authNotice, refreshUser, refreshAccessToken],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

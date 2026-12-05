import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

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
  login: (email: string, password: string) => Promise<User>
  register: (email: string, password: string) => Promise<User>
  logout: () => Promise<void>
  refreshUser: () => Promise<User | null>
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

  const refreshUser = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/auth/refresh/`, {
        method: 'POST',
        credentials: 'include',
      })
      const data = await readJson(response)
      setAccessToken(data.access)
      const me = await fetch(`${apiBaseUrl}/auth/me/`, {
        headers: { Authorization: `Bearer ${data.access}` },
        credentials: 'include',
      })
      const meData = await readJson(me)
      setUser(meData.user)
      return meData.user as User
    } catch {
      setAccessToken(null)
      setUser(null)
      return null
    }
  }

  useEffect(() => {
    refreshUser().finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    const response = await fetch(`${apiBaseUrl}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    })
    const data = await readJson(response)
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
    setAccessToken(data.access)
    setUser(data.user)
    return data.user as User
  }

  const logout = async () => {
    await fetch(`${apiBaseUrl}/auth/logout/`, {
      method: 'POST',
      credentials: 'include',
    }).catch(() => undefined)
    setAccessToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, accessToken, login, register, logout, refreshUser }),
    [user, loading, accessToken],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

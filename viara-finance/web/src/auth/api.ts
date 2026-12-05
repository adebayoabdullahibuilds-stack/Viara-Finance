import type { Profile } from './AuthContext'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1'

export async function authFetch<T>(
  path: string,
  accessToken: string | null,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.error?.message ?? 'Something went wrong.')
  }
  return data as T
}

export type OnboardingResponse = {
  step: number
  completed: boolean
  profile: Profile
  account: {
    id: string
    name: string
    type: string
    currency: string
    opening_balance_minor: number
  } | null
}

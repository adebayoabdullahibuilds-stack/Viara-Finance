import type { Profile } from './AuthContext'

export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? `http://${window.location.hostname}:8000/api/v1`

export async function authFetch<T>(
  path: string,
  accessToken: string | null,
  options: RequestInit = {},
  refreshAccessToken?: () => Promise<string | null>,
): Promise<T> {
  const send = (token: string | null) =>
    fetch(`${apiBaseUrl}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })
  let response = await send(accessToken)
  if (response.status === 401 && refreshAccessToken) {
    const refreshedToken = await refreshAccessToken()
    if (refreshedToken) response = await send(refreshedToken)
  }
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
  allowed_age_bands: string[]
  allowed_countries: string[]
  age_policy_message: string
  account: {
    id: string
    name: string
    type: string
    currency: string
    opening_balance_minor: number
  } | null
}

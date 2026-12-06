import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import type { ReactNode } from 'react'

export function ProtectedRoute({
  children,
  requireOnboarding = false,
}: {
  children: ReactNode
  requireOnboarding?: boolean
}) {
  const { user, loading } = useAuth()

  if (loading) return <div className="page-state">Loading...</div>
  if (!user) return <Navigate to="/login" replace />
  if (!requireOnboarding && !user.profile.onboarding_completed) {
    return <Navigate to="/onboarding" replace />
  }
  if (requireOnboarding && user.profile.onboarding_completed) {
    return <Navigate to="/dashboard" replace />
  }
  return children
}

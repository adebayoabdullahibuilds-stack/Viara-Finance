import { useAuth } from '../auth/AuthContext'

export function Profile() {
  const { user } = useAuth()
  return (
    <section className="placeholder-page">
      <h1>Profile</h1>
      <p>{user?.profile.first_name || 'Your profile'} · {user?.email}</p>
    </section>
  )
}

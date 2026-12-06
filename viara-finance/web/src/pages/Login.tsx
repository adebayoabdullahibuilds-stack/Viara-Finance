import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../auth/AuthContext'

const schema = z.object({
  email: z.string().trim().email('Enter a valid email.'),
  password: z.string().min(1, 'Enter your password.'),
})

export function Login() {
  const { user, loading, authNotice, login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>()

  if (loading) return <main className="page-state">Loading...</main>
  if (user) return <Navigate to={user.profile.onboarding_completed ? '/dashboard' : '/onboarding'} replace />

  const onSubmit = handleSubmit(async (values) => {
    setError('')
    try {
      const nextUser = await login(values.email.trim(), values.password)
      navigate(nextUser.profile.onboarding_completed ? '/dashboard' : '/onboarding', { replace: true })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not sign in.')
    }
  })

  return (
    <main className="auth-page">
      <section className="auth-card">
        <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" />
        <h1>Welcome back</h1>
        <p className="muted">Sign in to keep track of your money.</p>
        {authNotice && <p className="form-error" role="status">{authNotice}</p>}
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="login-email">Email</label>
          <input id="login-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'login-email-error' : undefined}
            {...register('email', { validate: (value) => schema.shape.email.safeParse(value.trim()).success || 'Enter a valid email.' })} />
          {errors.email && <p id="login-email-error" className="field-error">{errors.email.message}</p>}
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" autoComplete="current-password" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'login-password-error' : undefined}
            {...register('password', { validate: (value) => schema.shape.password.safeParse(value).success || 'Enter your password.' })} />
          {errors.password && <p id="login-password-error" className="field-error">{errors.password.message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="auth-switch">New to Viara? <Link to="/register">Create an account</Link></p>
        <p className="auth-switch"><Link to="/forgot-password">Forgot your password?</Link></p>
      </section>
    </main>
  )
}

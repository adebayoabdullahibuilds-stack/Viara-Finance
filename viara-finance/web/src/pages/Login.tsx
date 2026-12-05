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
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>()

  if (user) return <Navigate to={user.profile.onboarding_completed ? '/' : '/onboarding'} replace />

  const onSubmit = handleSubmit(async (values) => {
    setError('')
    try {
      const parsed = schema.parse(values)
      const nextUser = await login(parsed.email, parsed.password)
      navigate(nextUser.profile.onboarding_completed ? '/' : '/onboarding', { replace: true })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not sign in.')
    }
  })

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand-mark">V</div>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to keep track of your money.</p>
        <form onSubmit={onSubmit} noValidate>
          <label>Email
            <input type="email" autoComplete="email" {...register('email')} />
          </label>
          {errors.email && <p className="field-error">{errors.email.message}</p>}
          <label>Password
            <input type="password" autoComplete="current-password" {...register('password')} />
          </label>
          {errors.password && <p className="field-error">{errors.password.message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="auth-switch">New to Viara? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  )
}

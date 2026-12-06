import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../auth/AuthContext'

const schema = z.object({
  email: z.string().trim().email('Enter a valid email.'),
  password: z.string().min(8, 'Use at least 8 characters.'),
})

export function Register() {
  const { user, loading, authNotice, register: createAccount } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>()

  const onSubmit = handleSubmit(async (values) => {
    setError('')
    try {
      const parsed = schema.parse(values)
      await createAccount(parsed.email, parsed.password)
      navigate('/onboarding', { replace: true })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not create your account.')
    }
  })

  if (loading) return <main className="page-state">Loading...</main>
  if (user) return <Navigate to={user.profile.onboarding_completed ? '/dashboard' : '/onboarding'} replace />

  return (
    <main className="auth-page">
      <section className="auth-card">
        <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" />
        <h1>Create your account</h1>
        <p className="muted">Start with one calm view of your money.</p>
        {authNotice && <p className="form-error" role="status">{authNotice}</p>}
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            {...register('email', {
              validate: (value) =>
                schema.shape.email.safeParse(value.trim()).success || 'Enter a valid email.',
            })}
          />
          {errors.email && <p id="register-email-error" className="field-error">{errors.email.message}</p>}
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'register-password-error' : undefined}
            {...register('password', {
              validate: (value) =>
                schema.shape.password.safeParse(value).success || 'Use at least 8 characters.',
            })}
          />
          {errors.password && <p id="register-password-error" className="field-error">{errors.password.message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Creating...' : 'Create account'}
          </button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  )
}

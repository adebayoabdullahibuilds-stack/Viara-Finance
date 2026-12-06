import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { apiBaseUrl } from '../auth/api'

const schema = z.object({ email: z.string().trim().email('Enter a valid email.') })

export function ForgotPassword() {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<z.infer<typeof schema>>()

  const onSubmit = handleSubmit(async ({ email }) => {
    setError('')
    setMessage('')
    try {
      const response = await fetch(`${apiBaseUrl}/auth/password-reset/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!response.ok) throw new Error('Could not send the reset link. Please try again.')
      setMessage('If an account matches that email, a reset link is on its way.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not send the reset link.')
    }
  })

  return (
    <main className="auth-page">
      <section className="auth-card">
        <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" />
        <h1>Reset your password</h1>
        <p className="muted">We’ll send a reset link if an account matches your email.</p>
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="reset-email">Email</label>
          <input
            id="reset-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'reset-email-error' : undefined}
            {...register('email', {
              validate: (value) => schema.shape.email.safeParse(value.trim()).success || 'Enter a valid email.',
            })}
          />
          {errors.email && <p id="reset-email-error" className="field-error">{errors.email.message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="muted" role="status">{message}</p>}
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Sending...' : 'Send reset link'}
          </button>
        </form>
        <p className="auth-switch"><Link to="/login">Back to sign in</Link></p>
      </section>
    </main>
  )
}

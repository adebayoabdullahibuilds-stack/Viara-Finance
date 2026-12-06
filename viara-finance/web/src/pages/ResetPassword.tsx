import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useParams } from 'react-router-dom'
import { z } from 'zod'
import { apiBaseUrl } from '../auth/api'

const schema = z.object({ password: z.string().min(8, 'Use at least 8 characters.') })

export function ResetPassword() {
  const { uid, token } = useParams()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<z.infer<typeof schema>>()

  const onSubmit = handleSubmit(async ({ password }) => {
    setError('')
    try {
      const response = await fetch(`${apiBaseUrl}/auth/password-reset/confirm/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ uid, token, password }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.error?.message ?? 'This reset link is invalid or has expired.')
      }
      setMessage('Your password has been updated. Sign in with your new password.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not reset your password.')
    }
  })

  return (
    <main className="auth-page">
      <section className="auth-card">
        <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" />
        <h1>Choose a new password</h1>
        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="new-password">New password</label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'new-password-error' : undefined}
            {...register('password', {
              validate: (value) =>
                schema.shape.password.safeParse(value).success || 'Use at least 8 characters.',
            })}
          />
          {errors.password && <p id="new-password-error" className="field-error">{errors.password.message}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="muted" role="status">{message}</p>}
          {!message && (
            <button className="primary-button" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Updating...' : 'Update password'}
            </button>
          )}
        </form>
        {message && <p className="auth-switch"><Link to="/login">Sign in</Link></p>}
      </section>
    </main>
  )
}

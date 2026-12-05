import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../auth/AuthContext'

const schema = z.object({
  email: z.string().trim().email('Enter a valid email.'),
  password: z.string().min(8, 'Use at least 8 characters.'),
})

export function Register() {
  const { register: createAccount } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<z.infer<typeof schema>>()

  const onSubmit = handleSubmit(async (values) => {
    setError('')
    try {
      await createAccount(schema.parse(values).email, schema.parse(values).password)
      navigate('/onboarding', { replace: true })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not create your account.')
    }
  })

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand-mark">V</div>
        <h1>Create your account</h1>
        <p className="muted">Start with one calm view of your money.</p>
        <form onSubmit={onSubmit} noValidate>
          <label>Email
            <input type="email" autoComplete="email" {...register('email')} />
          </label>
          {errors.email && <p className="field-error">{errors.email.message}</p>}
          <label>Password
            <input type="password" autoComplete="new-password" {...register('password')} />
          </label>
          {errors.password && <p className="field-error">{errors.password.message}</p>}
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

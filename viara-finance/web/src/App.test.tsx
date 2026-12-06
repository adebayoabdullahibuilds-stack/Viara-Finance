import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('shows the sign-in page for a signed-out visitor', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: () => Promise.resolve({ error: { message: 'Sign in again.' } }),
      }),
    )
    window.history.pushState({}, '', '/login')

    render(<App />)

    expect(await screen.findByText('Welcome back')).toBeInTheDocument()
  })

  it('shows accessible inline registration validation before submitting', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ error: { message: 'Sign in again.' } }),
    })
    vi.stubGlobal('fetch', fetchMock)
    window.history.pushState({}, '', '/register')

    render(<App />)

    fireEvent.change(await screen.findByLabelText('Email'), {
      target: { value: 'not-an-email' },
    })
    fireEvent.change(screen.getByLabelText('Password', { selector: '#register-password' }), {
      target: { value: 'short' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }))

    expect(await screen.findByText('Enter a valid email.')).toBeInTheDocument()
    expect(screen.getByText('Use at least 8 characters.')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('redirects an authenticated visitor away from registration', async () => {
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ access: 'memory-only-token' }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () =>
            Promise.resolve({
              user: {
                id: 'user-id',
                email: 'ada@example.com',
                profile: {
                  first_name: 'Ada',
                  age_band: '18-24',
                  country: 'NG',
                  employment_statuses: [],
                  income_range: '',
                  pay_frequency: '',
                  base_currency: 'NGN',
                  primary_goal: '',
                  onboarding_step: 5,
                  onboarding_completed: true,
                  theme: 'light',
                },
              },
            }),
        }),
    )
    window.history.pushState({}, '', '/register')

    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Good to see you, Ada.' })).toBeInTheDocument()
  })

  it('shows the public landing page and its mobile navigation', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: () => Promise.resolve({ error: { message: 'Sign in again.' } }),
      }),
    )
    vi.stubGlobal('IntersectionObserver', undefined)
    window.history.pushState({}, '', '/')

    render(<App />)

    expect(await screen.findByRole('heading', {
      name: 'Understand your money. Feel more in control.',
    })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'The basics, all in one place.' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Get started' }).length).toBeGreaterThan(0)
  })
})

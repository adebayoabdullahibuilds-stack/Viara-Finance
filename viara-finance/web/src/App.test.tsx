import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  afterEach(() => {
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
})

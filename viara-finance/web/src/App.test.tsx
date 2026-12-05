import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows the API healthy state', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            status: 'ok',
            service: 'viara-finance-api',
            timestamp: '2026-12-05T22:51:31+01:00',
          }),
      }),
    )

    render(<App />)

    expect(await screen.findByText('API is healthy')).toBeInTheDocument()
  })
})

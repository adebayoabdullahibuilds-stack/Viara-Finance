import { useEffect, useState } from 'react'

type HealthResponse = {
  status: 'ok'
  service: string
  timestamp: string
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1'

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(`${apiBaseUrl}/health/`)
      .then((response) => {
        if (!response.ok) throw new Error(`Health check failed (${response.status})`)
        return response.json() as Promise<HealthResponse>
      })
      .then(setHealth)
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : 'Health check unavailable')
      })
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 rounded-full border border-border px-4 py-1 text-sm font-medium text-muted-foreground">
          Foundation status
        </div>
        <h1 className="text-4xl font-bold tracking-tight">Viara Finance</h1>
        <p className="mt-3 max-w-md text-muted-foreground">
          Your money companion for a clearer, calmer financial life.
        </p>

        <div className="mt-8 min-h-24 w-full rounded-2xl border border-border bg-card p-6 shadow-sm">
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          {!health && !error && <p className="text-muted-foreground">Checking API...</p>}
          {health && (
            <div>
              <p className="font-semibold text-success">API is healthy</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {health.service} · {new Date(health.timestamp).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default App

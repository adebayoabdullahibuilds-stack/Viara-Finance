import { Link } from 'react-router-dom'
import { landingContent } from './landingContent'

export function LegalPlaceholder({ page }: { page: 'privacy' | 'terms' }) {
  const content = landingContent.legalPlaceholders[page]
  return (
    <main className="legal-placeholder">
      <a className="wordmark" href="/">
        <span className="brand-mark" aria-hidden="true">V</span>
        <span>Viara Finance</span>
      </a>
      <h1>{content.heading}</h1>
      <p>{content.body}</p>
      <Link to="/">Back to Viara Finance</Link>
    </main>
  )
}

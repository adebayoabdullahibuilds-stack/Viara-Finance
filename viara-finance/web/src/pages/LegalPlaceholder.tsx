import { Link } from 'react-router-dom'
import { landingContent } from './landingContent'

export function LegalPlaceholder({ page }: { page: 'privacy' | 'terms' }) {
  const content = landingContent.legalPlaceholders[page]
  return (
    <main className="legal-placeholder">
      <a className="wordmark" href="/">
        <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" aria-hidden="true" />
        <span>Viara Finance</span>
      </a>
      <h1>{content.heading}</h1>
      <p>{content.body}</p>
      <Link to="/">Back to Viara Finance</Link>
    </main>
  )
}

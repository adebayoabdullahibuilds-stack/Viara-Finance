import { useEffect, useRef, useState, type ComponentType } from 'react'
import { Navigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useAuth } from '../auth/AuthContext'
import { formatAmount } from '../lib/money'
import { landingContent } from './landingContent'
import './landing.css'

export function LandingPage() {
  const { user, loading } = useAuth()
  const [darkMode, setDarkMode] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [BelowFold, setBelowFold] = useState<ComponentType | null>(null)
  const belowFoldRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    const target = belowFoldRef.current
    if (!target) return
    const loadSections = () => {
      import('./LandingBelowFold').then(({ LandingBelowFold }) => {
        setBelowFold(() => LandingBelowFold)
      })
    }
    if (typeof window.IntersectionObserver !== 'function') {
      loadSections()
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          loadSections()
        }
      },
      { rootMargin: '700px 0px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [loading])

  if (user) {
    return <Navigate to={user.profile.onboarding_completed ? '/dashboard' : '/onboarding'} replace />
  }

  const copy = landingContent

  return (
    <main className="landing-page">
      <header className="landing-header">
        <div className="landing-container header-inner">
          <a className="wordmark" href="/" aria-label="Viara Finance home">
            <img className="brand-mark" src="/brand/viara-monogram.svg" alt="" aria-hidden="true" />
            <span>{copy.brand}</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {copy.navigation.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          </nav>
          <div className="header-actions">
            <Button
              type="button"
              variant="quiet"
              className="theme-toggle"
              aria-label={`Switch to ${darkMode ? copy.header.themeLabel.light : copy.header.themeLabel.dark} mode`}
              onClick={() => setDarkMode((current) => !current)}
            >
              <span aria-hidden="true">{darkMode ? copy.header.themeIcon.light : copy.header.themeIcon.dark}</span>
              <span className="theme-toggle-label">{darkMode ? copy.header.themeLabel.light : copy.header.themeLabel.dark}</span>
            </Button>
            <a className="header-login" href="/login">{copy.header.login}</a>
            <a className="ui-button ui-button-primary header-cta" href="/register">{copy.header.getStarted}</a>
            <Button
              type="button"
              variant="secondary"
              className="mobile-menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? copy.header.closeMenu : copy.header.openMenu}</span>
              <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
            {copy.navigation.map((link) => (
              <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <a href="/login" onClick={() => setMenuOpen(false)}>{copy.header.login}</a>
            <a href="/register" onClick={() => setMenuOpen(false)}>{copy.header.getStarted}</a>
          </nav>
        )}
      </header>

      <section className="landing-hero">
        <div className="landing-container hero-grid">
          <div className="hero-copy">
            <p className="landing-eyebrow"><span className="eyebrow-dot" />{copy.hero.eyebrow}</p>
            <h1>{copy.hero.headline}</h1>
            <p className="hero-support">{copy.hero.support}</p>
            <div className="hero-actions">
              <a className="ui-button ui-button-primary ui-button-large" href="/register">
                {copy.hero.primaryAction}<span aria-hidden="true">↗</span>
              </a>
              <a className="hero-secondary" href="#how-it-works">{copy.hero.secondaryAction}<span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-note">{copy.hero.manualEntryNote}</p>
          </div>
          <div className="product-preview" role="img" aria-label={copy.preview.illustrationLabel}>
            <div className="preview-window">
              <p className="preview-sample-note">{copy.preview.sampleNotice}</p>
              <div className="preview-topbar">
                <span className="preview-brand"><span className="preview-logo" aria-hidden="true">V</span> {copy.brand}</span>
                <span className="preview-date">{copy.preview.month} <span aria-hidden="true">⌄</span></span>
              </div>
              <div className="preview-greeting">{copy.preview.title}</div>
              <div className="preview-balance-card">
                <span>{copy.preview.accountBalanceLabel}</span>
                <strong>{formatAmount(copy.preview.accountBalanceMinor)}</strong>
                <div className="preview-balance-meta"><span>{copy.preview.accountCount}</span><span>{copy.preview.sampleNotice}</span></div>
              </div>
              <div className="preview-bottom">
                <div className="preview-spend-card">
                  <span className="preview-label">{copy.preview.spendingTitle}</span>
                  <strong>{formatAmount(copy.preview.spendingMinor)}</strong>
                  <div className="spend-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
                  <div className="preview-weeks">{copy.preview.weekLabels.map((week) => <span key={week}>{week}</span>)}</div>
                </div>
                <div className="preview-activity">
                  <span className="preview-label">{copy.preview.recentActivity}</span>
                  {copy.preview.entries.map((entry) => (
                    <div key={entry.title}>
                      <span className={`activity-icon ${entry.kind}`} aria-hidden="true">{entry.icon}</span>
                      <span>{entry.title}<small>{entry.detail}</small></span>
                      <b className={entry.amountMinor > 0 ? 'preview-positive' : ''}>
                        {formatAmount(Math.abs(entry.amountMinor))}
                      </b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="preview-float-chip"><span aria-hidden="true">✓</span> {copy.preview.oneClearView}</div>
          </div>
        </div>
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
      </section>

      <div ref={belowFoldRef} className="below-fold-anchor" aria-hidden="true" />
      {BelowFold ? <BelowFold /> : <div className="below-fold-placeholder" aria-hidden="true" />}
    </main>
  )
}

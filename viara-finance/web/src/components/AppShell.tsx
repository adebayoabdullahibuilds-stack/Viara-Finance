import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export function AppShell() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const theme = user?.profile.theme ?? 'light'

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const initials = (user?.profile.first_name || user?.email || 'V')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const toggleTheme = () => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'light' : 'dark'
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><img className="brand-mark" src="/brand/viara-monogram.svg" alt="" /><strong>Viara</strong></div>
        <nav>
          <NavLink to="/dashboard" end>Dashboard</NavLink>
          <span>Accounts</span>
          <span>Transactions</span>
          <span>Budgets</span>
          <span>Goals</span>
        </nav>
      </aside>
      <main className="app-main">
        <header className="app-header">
          <button type="button" className="theme-button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <div className="avatar-menu" ref={menuRef}>
            <button type="button" className="avatar" onClick={() => setMenuOpen((open) => !open)} aria-label="Open account menu">
              {initials}
            </button>
            {menuOpen && (
              <div className="dropdown">
                <NavLink to="/profile" onClick={() => setMenuOpen(false)}>Profile</NavLink>
                <NavLink to="/settings" onClick={() => setMenuOpen(false)}>Settings</NavLink>
                <button type="button" onClick={() => void logout()}>Sign out</button>
              </div>
            )}
          </div>
        </header>
        <Outlet />
      </main>
      <nav className="bottom-nav">
        <NavLink to="/dashboard" end>Dashboard</NavLink>
        <span>Accounts</span>
        <span>Transactions</span>
        <NavLink to="/profile">Profile</NavLink>
      </nav>
    </div>
  )
}

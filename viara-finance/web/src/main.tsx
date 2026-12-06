import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const updateThemeMeta = () => {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.append(meta)
  }
  const background = getComputedStyle(document.documentElement).getPropertyValue('--background').trim()
  meta.content = background
}

updateThemeMeta()
new MutationObserver(updateThemeMeta).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

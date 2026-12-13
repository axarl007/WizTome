import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const isSingleFile = import.meta.env.MODE === 'single'

// The single-file offline copy exists for the PM Playbook, so open straight into it.
if (isSingleFile && !window.location.hash) window.location.hash = '/pm'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Offline support for the hosted site. Skipped in dev and in the single-file build
// (which is already fully offline and may be opened from file://).
if (import.meta.env.PROD && !isSingleFile && 'serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // Offline support is a progressive enhancement; the site still works without it.
    })
  })
}

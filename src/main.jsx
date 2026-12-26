import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'


// Ensure the site uses the light theme regardless of any prior state
try {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.classList.remove('dark');
    const root = document.documentElement.style;
    root.setProperty('--bg', '#F7F5F1');
    root.setProperty('--panel', '#FFFFFF');
    root.setProperty('--panel-border', '#E5E1D8');
    root.setProperty('--text', '#14140F');
    root.setProperty('--text-muted', '#6B6A62');
    root.setProperty('--cyan', '#0C7A6E');
    root.setProperty('--amber', '#A5691A');
    root.setProperty('--hero-accent', '#A5691A');
  }
} catch (e) {
  // ignore during SSR or unexpected environments
}

try {
  console.log('main: mounting React app')
  const rootEl = document.getElementById('root')
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
} catch (e) {
  // If React throws during render, show the error in the page so it's visible
  // in the browser without needing the console overlay.
  try {
    const root = document.getElementById('root')
    if (root) {
      root.innerHTML = `<div style="padding:24px;background:#fff0f0;color:#7a1b1b;font-family:system-ui;"><h2>Client render error</h2><pre>${String(e.message)}</pre></div>`
    }
  } catch (inner) {
    // swallow
  }
  // rethrow after rendering fallback so Vite overlay still shows stack trace
  throw e
}

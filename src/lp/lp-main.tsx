import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../styles/theme.css'
import './lp.css'
import { initAnalytics } from '../lib/analytics'
import LandingPage from './LandingPage'

// LP entry — FINAL. HARD RULE: nothing under src/lp/ may import react-router-dom
// or framer-motion (ad Quality Score needs a tiny bundle; CSS transitions only).
initAnalytics()

createRoot(document.getElementById('lp-root')!).render(
  <StrictMode>
    <LandingPage />
  </StrictMode>,
)

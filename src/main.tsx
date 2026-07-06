import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/theme.css'
import { initAnalytics } from './lib/analytics'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Home loads eagerly (it's the landing route). Everything else is code-split
// so homepage visitors never download Booking/Contact/Cafe/NotFound's JS.
const Booking = lazy(() => import('./pages/Booking'))
const Contact = lazy(() => import('./pages/Contact'))
const Cafe = lazy(() => import('./pages/Cafe'))
const NotFound = lazy(() => import('./pages/NotFound'))

initAnalytics()

// Routing is final — executor: do not add/rename routes.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="booking" element={<Booking />} />
            <Route path="contact" element={<Contact />} />
            <Route path="cafe" element={<Cafe />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)

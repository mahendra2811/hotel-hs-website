import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/theme.css'
import { initAnalytics } from './lib/analytics'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Booking from './pages/Booking'
import Contact from './pages/Contact'
import Cafe from './pages/Cafe'
import NotFound from './pages/NotFound'

initAnalytics()

// Routing is final — executor: do not add/rename routes.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="booking" element={<Booking />} />
          <Route path="contact" element={<Contact />} />
          <Route path="cafe" element={<Cafe />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

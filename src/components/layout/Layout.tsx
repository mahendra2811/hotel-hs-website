import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { applySeo, pageKeyFromPath } from '../../lib/seo'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppSticky from '../sticky/WhatsAppSticky'
import BookNowSticky from '../sticky/BookNowSticky'
import styles from './Layout.module.css'

/**
 * App shell — WIRING IS FINAL. Executor: fill Navbar/Footer/stickies, not this file.
 * Already handled here: scroll-to-top + per-page SEO on route change.
 * styles.main must pad bottom by var(--sticky-clearance) so stickies never cover content.
 */
export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    applySeo(pageKeyFromPath(pathname))
  }, [pathname])

  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppSticky />
      <BookNowSticky />
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { brand, nav, site } from '../../lib/content'
import Button from '../common/Button'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      function onKey(e: KeyboardEvent) {
        if (e.key === 'Escape') setOpen(false)
      }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`${styles.navbar} ${solid ? styles.solid : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} onClick={() => setOpen(false)}>
          <img src={brand.logo} alt={brand.logoAlt} height={40} />
          <span>{site.name}</span>
        </Link>

        <nav className={styles.links}>
          {nav.links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.desktopCta}>
          <Button variant="primary" size="md" to="/booking">
            {nav.cta}
          </Button>
        </div>

        <button
          type="button"
          className={styles.hamburger}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button type="button" className={styles.overlayClose} aria-label="Close menu" onClick={() => setOpen(false)}>
              ✕
            </button>
            <motion.nav
              className={styles.overlayLinks}
              initial={reduceMotion ? undefined : { y: 16, opacity: 0 }}
              animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
              transition={{ duration: 0.25, delay: 0.05 }}
            >
              {nav.links.map((link) => (
                <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={styles.overlayLink}>
                  {link.label}
                </NavLink>
              ))}
              <Button variant="primary" size="lg" to="/booking" onClick={() => setOpen(false)}>
                {nav.cta}
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

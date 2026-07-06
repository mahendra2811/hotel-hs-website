import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { hero } from '../../lib/content'
import { openWhatsApp } from '../../lib/links'
import Button from '../common/Button'
import ScrimImage from '../common/ScrimImage'
import styles from './Hero.module.css'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)

  // Pointer-parallax tilt: plain DOM + CSS custom properties, no framer-motion.
  // Desktop-with-mouse only — touch devices never fire mousemove, so this
  // stays fully inert (zero cost) on mobile rather than paying for spring
  // physics setup that would never visually fire there.
  useEffect(() => {
    const el = wrapRef.current
    if (!el || reduceMotion) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    function onMouseMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect()
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -12
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 12
      el!.style.setProperty('--tilt-rx', `${rx}deg`)
      el!.style.setProperty('--tilt-ry', `${ry}deg`)
    }

    function onMouseLeave() {
      el!.style.setProperty('--tilt-rx', '0deg')
      el!.style.setProperty('--tilt-ry', '0deg')
    }

    el.addEventListener('mousemove', onMouseMove)
    el.addEventListener('mouseleave', onMouseLeave)
    return () => {
      el.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [reduceMotion])

  return (
    <section className={styles.hero}>
      <motion.div
        className={styles.text}
        initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 className={styles.h1}>{hero.h1}</h1>
        <p className={styles.subhead}>{hero.subhead}</p>
        <div className={styles.ctaRow}>
          <Button variant="whatsapp" size="lg" onClick={() => openWhatsApp(undefined, 'hero')}>
            {hero.ctaPrimary}
          </Button>
          <Button variant="ghost" size="lg" href="#room">
            {hero.ctaSecondary}
          </Button>
        </div>
      </motion.div>

      <div ref={wrapRef} className={styles.imageWrap}>
        <div className={styles.tiltInner}>
          <ScrimImage base="hero" alt={hero.imageAlt} eager scrim="left" className={styles.heroImage} />
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { hero } from '../../lib/content'
import { openWhatsApp } from '../../lib/links'
import Button from '../common/Button'
import ScrimImage from '../common/ScrimImage'
import styles from './Hero.module.css'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 20 })

  function onMouseMove(e: React.MouseEvent) {
    if (reduceMotion || !wrapRef.current) return
    const rect = wrapRef.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function onMouseLeave() {
    mx.set(0)
    my.set(0)
  }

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

      <div
        ref={wrapRef}
        className={styles.imageWrap}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        <motion.div
          className={styles.tiltInner}
          style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
        >
          <ScrimImage base="hero" alt={hero.imageAlt} eager scrim="left" className={styles.heroImage} />
        </motion.div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { brand, cafePage } from '../lib/content'
import { TEL_LINK, track, trackCall, waLink } from '../lib/links'
import Button from '../components/common/Button'
import Lightbox from '../components/common/Lightbox'
import ScrimImage from '../components/common/ScrimImage'
import styles from './Cafe.module.css'

export default function Cafe() {
  const [open, setOpen] = useState(false)

  return (
    <div className={styles.page}>
      <div className={styles.heroBand}>
        <ScrimImage base="cafe-food" alt={cafePage.blurb} eager scrim="left" className={styles.heroImage} />
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>{cafePage.eyebrow}</p>
          <h1 className={styles.heading}>{cafePage.heading}</h1>
          <p className={styles.blurb}>{cafePage.blurb}</p>
        </div>
      </div>

      <div className={styles.menuWrap}>
        <button type="button" className={styles.menuButton} aria-label={brand.cafeMenuAlt} onClick={() => setOpen(true)}>
          <img src={brand.cafeMenu} alt={brand.cafeMenuAlt} loading="eager" className={styles.menuImage} />
        </button>
        <p className={styles.menuHint}>{cafePage.menuHint}</p>
      </div>

      <div className={styles.orderRow}>
        <p className={styles.orderNote}>{cafePage.orderNote}</p>
        <div className={styles.orderButtons}>
          <Button
            variant="whatsapp"
            href={waLink(cafePage.whatsappOrderMessage)}
            onClick={() => track('whatsapp_click', { source: 'cafe' })}
          >
            {cafePage.whatsappCta}
          </Button>
          <Button variant="ghost" href={TEL_LINK} onClick={() => trackCall('cafe')}>
            {cafePage.callCta}
          </Button>
        </div>
      </div>

      <Lightbox
        images={[{ src: brand.cafeMenu, alt: brand.cafeMenuAlt }]}
        openIndex={open ? 0 : null}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}

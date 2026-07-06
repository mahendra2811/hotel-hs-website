import { useState } from 'react'
import { gallery, imagePaths } from '../../lib/content'
import Lightbox from '../common/Lightbox'
import ScrimImage from '../common/ScrimImage'
import SectionHeading from '../common/SectionHeading'
import styles from './Gallery.module.css'

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const lightboxImages = gallery.items.map((item) => ({
    src: imagePaths(item.imageBase).desktop,
    alt: item.alt,
  }))

  return (
    <section className={styles.gallery}>
      <div className={styles.inner}>
        <SectionHeading eyebrow={gallery.eyebrow} heading={gallery.heading} sub={gallery.sub} align="center" />
        <div className={styles.grid}>
          {gallery.items.map((item, i) => (
            <button
              key={item.alt}
              type="button"
              className={styles.cell}
              aria-label={`View photo: ${item.alt}`}
              onClick={() => setOpenIndex(i)}
            >
              <ScrimImage base={item.imageBase} alt={item.alt} scrim="none" />
            </button>
          ))}
        </div>
      </div>

      <Lightbox images={lightboxImages} openIndex={openIndex} onClose={() => setOpenIndex(null)} onNavigate={setOpenIndex} />
    </section>
  )
}

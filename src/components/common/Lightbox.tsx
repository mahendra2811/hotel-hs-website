import { useEffect, useRef } from 'react'
import { Icon } from './icons'
import styles from './Lightbox.module.css'

export interface LightboxImage {
  src: string
  alt: string
}

export interface LightboxProps {
  images: LightboxImage[]
  openIndex: number | null
  onClose: () => void
  onNavigate?: (index: number) => void
}

export default function Lightbox({ images, openIndex, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (openIndex === null) return
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && onNavigate && images.length > 1) {
        onNavigate((openIndex! - 1 + images.length) % images.length)
      }
      if (e.key === 'ArrowRight' && onNavigate && images.length > 1) {
        onNavigate((openIndex! + 1) % images.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [openIndex, images.length, onClose, onNavigate])

  if (openIndex === null || !images.length) return null
  const current = images[openIndex]

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        <Icon name="close" size={28} />
      </button>

      {images.length > 1 && onNavigate && (
        <button
          type="button"
          className={styles.prev}
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((openIndex - 1 + images.length) % images.length)
          }}
        >
          <Icon name="arrowLeft" size={28} />
        </button>
      )}

      <img
        src={current.src}
        alt={current.alt}
        className={styles.image}
        onClick={(e) => e.stopPropagation()}
      />

      {images.length > 1 && onNavigate && (
        <button
          type="button"
          className={styles.next}
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((openIndex + 1) % images.length)
          }}
        >
          <Icon name="arrowRight" size={28} />
        </button>
      )}
    </div>
  )
}

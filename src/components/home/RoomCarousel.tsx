import { useRef, useState } from 'react'
import { roomCarousel } from '../../lib/content'
import { Icon } from '../common/icons'
import ScrimImage from '../common/ScrimImage'
import SectionHeading from '../common/SectionHeading'
import styles from './RoomCarousel.module.css'

export default function RoomCarousel() {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const slides = roomCarousel.slides

  function go(i: number) {
    setIndex((i + slides.length) % slides.length)
  }

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 48) {
      go(delta > 0 ? index - 1 : index + 1)
    }
    touchStartX.current = null
  }

  return (
    <section className={styles.carousel} id="room">
      <div className={styles.inner}>
        <SectionHeading eyebrow="The Room" heading={roomCarousel.heading} sub={roomCarousel.sub} align="center" />

        <div className={styles.viewport} aria-roledescription="carousel" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
            {slides.map((slide) => (
              <div className={styles.slide} key={slide.title}>
                <ScrimImage base={slide.imageBase} alt={slide.alt} scrim="bottom" />
                <div className={styles.caption}>
                  <p className={styles.slideTitle}>{slide.title}</p>
                  <p className={styles.slideText}>{slide.caption}</p>
                </div>
              </div>
            ))}
          </div>

          <button type="button" className={styles.arrowLeft} aria-label="Previous slide" onClick={() => go(index - 1)}>
            <Icon name="arrowLeft" />
          </button>
          <button type="button" className={styles.arrowRight} aria-label="Next slide" onClick={() => go(index + 1)}>
            <Icon name="arrowRight" />
          </button>
        </div>

        <div className={styles.dots}>
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

import { cafeTeaser } from '../../lib/content'
import Button from '../common/Button'
import ScrimImage from '../common/ScrimImage'
import styles from './CafeTeaser.module.css'

export default function CafeTeaser() {
  return (
    <section className={styles.teaser}>
      <ScrimImage base="cafe-food" alt={cafeTeaser.imageAlt} scrim="left" className={styles.bg} />
      <div className={styles.content}>
        <p className={styles.eyebrow}>{cafeTeaser.eyebrow}</p>
        <h2 className={styles.heading}>{cafeTeaser.heading}</h2>
        <p className={styles.blurb}>{cafeTeaser.blurb}</p>
        <div className={styles.chips}>
          {cafeTeaser.categories.map((cat) => (
            <span key={cat} className={styles.chip}>
              {cat}
            </span>
          ))}
        </div>
        <Button variant="primary" to="/cafe">
          {cafeTeaser.cta}
        </Button>
      </div>
    </section>
  )
}

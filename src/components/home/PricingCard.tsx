import { pricing } from '../../lib/content'
import Button from '../common/Button'
import ScrimImage from '../common/ScrimImage'
import styles from './PricingCard.module.css'

export default function PricingCard() {
  return (
    <section className={styles.pricing}>
      <ScrimImage base="pricing-bg" alt="" scrim="bottom" className={styles.bg} />
      <div className={styles.card}>
        <p className={styles.eyebrow}>{pricing.eyebrow}</p>
        <h2 className={styles.heading}>{pricing.heading}</h2>
        <p className={styles.priceLine}>
          <span className={styles.qualifier}>{pricing.priceQualifier}</span>
          <span className={styles.price}>{pricing.price}</span>
          <span className={styles.duration}>{pricing.priceDuration}</span>
        </p>
        <p className={styles.extendedNote}>{pricing.extendedNote}</p>
        <p className={styles.reassurance}>{pricing.reassurance}</p>
        <Button variant="primary" size="lg" to="/booking">
          {pricing.cta}
        </Button>
      </div>
    </section>
  )
}

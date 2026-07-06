import { finalCta } from '../../lib/content'
import { openWhatsApp } from '../../lib/links'
import Button from '../common/Button'
import ScrimImage from '../common/ScrimImage'
import styles from './FinalCta.module.css'

export default function FinalCta() {
  return (
    <section className={styles.final}>
      <ScrimImage base="cta-bg" alt="" scrim="bottom" className={styles.bg} />
      <div className={styles.content}>
        <p className={styles.line}>{finalCta.line}</p>
        <p className={styles.sub}>{finalCta.sub}</p>
        <Button variant="whatsapp" size="lg" onClick={() => openWhatsApp(undefined, 'final_cta')}>
          {finalCta.cta}
        </Button>
      </div>
    </section>
  )
}

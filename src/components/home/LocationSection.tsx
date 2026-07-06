import { location, site } from '../../lib/content'
import { MAIL_LINK, MAPS_EMBED_URL, MAPS_LINK, TEL_LINK, trackCall } from '../../lib/links'
import Button from '../common/Button'
import SectionHeading from '../common/SectionHeading'
import styles from './LocationSection.module.css'

export default function LocationSection() {
  return (
    <section className={styles.location}>
      <div className={styles.inner}>
        <SectionHeading eyebrow={location.eyebrow} heading={location.heading} sub={location.blurb} />
        <div className={styles.cols}>
          <div>
            {site.addressLines.map((line) => (
              <p key={line} className={styles.addressLine}>
                {line}
              </p>
            ))}
            <div className={styles.actions}>
              <Button variant="ghost" href={MAPS_LINK}>
                {location.directionsCta}
              </Button>
              <Button variant="ghost" href={TEL_LINK} onClick={() => trackCall('location')}>
                {location.callCta}
              </Button>
              <Button variant="ghost" href={MAIL_LINK}>
                {location.mailCta}
              </Button>
            </div>
          </div>
          <div className={styles.mapWrap}>
            <iframe
              src={MAPS_EMBED_URL}
              title={location.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              width="100%"
              height="100%"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

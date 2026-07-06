import { amenities } from '../../lib/content'
import IconTile from '../common/IconTile'
import SectionHeading from '../common/SectionHeading'
import styles from './AmenitiesGrid.module.css'

export default function AmenitiesGrid() {
  return (
    <section className={styles.amenities}>
      <div className={styles.inner}>
        <SectionHeading eyebrow={amenities.eyebrow} heading={amenities.heading} sub={amenities.sub} align="center" />
        <div className={styles.grid}>
          {amenities.highlights.map((item) => (
            <IconTile key={item.label} icon={item.icon} title={item.label} />
          ))}
        </div>
        <p className={styles.footnote}>{amenities.footnote}</p>
      </div>
    </section>
  )
}

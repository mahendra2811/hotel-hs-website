import { trust } from '../../lib/content'
import IconTile from '../common/IconTile'
import styles from './TrustRow.module.css'

export default function TrustRow() {
  return (
    <section className={styles.trust}>
      <div className={styles.grid}>
        {trust.items.map((item) => (
          <IconTile key={item.title} icon={item.icon} title={item.title} blurb={item.blurb} />
        ))}
      </div>
    </section>
  )
}

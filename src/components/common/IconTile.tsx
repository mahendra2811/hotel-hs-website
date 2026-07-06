import type { IconName } from '../../lib/content'
import { Icon } from './icons'
import styles from './IconTile.module.css'

export interface IconTileProps {
  icon: IconName
  title: string
  blurb?: string
}

export default function IconTile({ icon, title, blurb }: IconTileProps) {
  return (
    <div className={styles.tile}>
      <span className={styles.iconWrap}>
        <Icon name={icon} />
      </span>
      <p className={styles.title}>{title}</p>
      {blurb && <p className={styles.blurb}>{blurb}</p>}
    </div>
  )
}

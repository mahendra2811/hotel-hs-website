import { Icon } from '../common/icons'
import { sticky } from '../../lib/content'
import { openWhatsApp } from '../../lib/links'
import styles from './WhatsAppSticky.module.css'

export default function WhatsAppSticky() {
  return (
    <button
      type="button"
      className={styles.root}
      aria-label={sticky.whatsappAria}
      onClick={() => openWhatsApp(undefined, 'sticky')}
    >
      <Icon name="whatsapp" size={28} />
    </button>
  )
}

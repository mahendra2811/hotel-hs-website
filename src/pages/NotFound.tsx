import { notFound } from '../lib/content'
import Button from '../components/common/Button'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <p className={styles.code}>{notFound.code}</p>
      <h1 className={styles.title}>{notFound.title}</h1>
      <p className={styles.line}>{notFound.line}</p>
      <Button variant="primary" to="/">
        {notFound.cta}
      </Button>
    </div>
  )
}

import { useLocation } from 'react-router-dom'
import Button from '../common/Button'
import { sticky } from '../../lib/content'
import styles from './BookNowSticky.module.css'

export default function BookNowSticky() {
  const { pathname } = useLocation()
  if (pathname === '/booking') return null

  return (
    <div className={styles.root}>
      <Button variant="primary" to="/booking" fullWidth>
        {sticky.bookNowLabel}
      </Button>
    </div>
  )
}

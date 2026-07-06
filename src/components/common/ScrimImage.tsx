import { imagePaths, type ImageBase } from '../../lib/content'
import styles from './ScrimImage.module.css'

export interface ScrimImageProps {
  base: ImageBase
  alt: string
  eager?: boolean
  scrim?: 'left' | 'bottom' | 'none'
  className?: string
}

export default function ScrimImage({ base, alt, eager = false, scrim = 'none', className }: ScrimImageProps) {
  const { mobile, desktop } = imagePaths(base)
  return (
    <div className={[styles.wrap, styles[`scrim-${scrim}`], className].filter(Boolean).join(' ')}>
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop} />
        <img
          src={mobile}
          alt={alt}
          className={styles.img}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          {...(eager ? { fetchPriority: 'high' as const } : {})}
        />
      </picture>
    </div>
  )
}

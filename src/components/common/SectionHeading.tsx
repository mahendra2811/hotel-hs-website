import styles from './SectionHeading.module.css'

export interface SectionHeadingProps {
  eyebrow?: string
  heading: string
  sub?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, heading, sub, align = 'left' }: SectionHeadingProps) {
  return (
    <header className={`${styles.wrap} ${align === 'center' ? styles.center : ''}`}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles.heading}>{heading}</h2>
      {sub && <p className={styles.sub}>{sub}</p>}
    </header>
  )
}

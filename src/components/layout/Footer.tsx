import { Link } from 'react-router-dom'
import { brand, footer, nav, site } from '../../lib/content'
import { MAIL_LINK, TEL_LINK, trackCall } from '../../lib/links'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div>
          <Link to="/" className={styles.brandRow}>
            <img src={brand.logo} alt={brand.logoAlt} height={36} />
            <span className={styles.brandName}>{site.name}</span>
          </Link>
          <p className={styles.tagline}>{footer.tagline}</p>
        </div>

        <div>
          <p className={styles.heading}>{footer.quickLinksHeading}</p>
          <ul className={styles.linkList}>
            {nav.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.heading}>{footer.contactHeading}</p>
          {site.addressLines.map((line) => (
            <p key={line} className={styles.addressLine}>
              {line}
            </p>
          ))}
          <p className={styles.contactLinks}>
            <a href={TEL_LINK} onClick={() => trackCall('footer')}>
              {site.phoneDisplay}
            </a>
          </p>
          <p className={styles.contactLinks}>
            <a href={MAIL_LINK}>{site.email}</a>
          </p>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>{footer.eligibilityNote}</p>
        <p>
          © {new Date().getFullYear()} {footer.copyright}
        </p>
      </div>
    </footer>
  )
}

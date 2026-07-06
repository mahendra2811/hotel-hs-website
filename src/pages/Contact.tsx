import { useState } from 'react'
import { contact, location, site } from '../lib/content'
import { MAIL_LINK, MAPS_EMBED_URL, MAPS_LINK, TEL_LINK, openWhatsApp, track, trackCall, waLink } from '../lib/links'
import Button from '../components/common/Button'
import SectionHeading from '../components/common/SectionHeading'
import { Icon } from '../components/common/icons'
import styles from './Contact.module.css'

interface FormState {
  name: string
  message: string
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', message: '' })
  const [errors, setErrors] = useState<Partial<FormState>>({})

  function attemptSubmit() {
    const next: Partial<FormState> = {}
    if (!form.name.trim()) next.name = contact.form.errors.name
    if (!form.message.trim()) next.message = contact.form.errors.message
    setErrors(next)
    if (Object.keys(next).length > 0) return

    openWhatsApp(`Hello, I am ${form.name.trim()}. ${form.message.trim()}`, 'contact_form')
  }

  return (
    <div className={styles.page}>
      <SectionHeading eyebrow={contact.eyebrow} heading={contact.heading} sub={contact.about} />

      <div className={styles.cols}>
        <div>
          <p className={styles.heading}>{contact.addressHeading}</p>
          {site.addressLines.map((line) => (
            <p key={line} className={styles.addressLine}>
              {line}
            </p>
          ))}

          <p className={styles.heading}>{contact.reachHeading}</p>
          <div className={styles.reachRow}>
            <Icon name="phone" size={20} />
            <a href={TEL_LINK} onClick={() => trackCall('contact')}>
              {site.phoneDisplay}
            </a>
          </div>
          <div className={styles.reachRow}>
            <Icon name="mail" size={20} />
            <a href={MAIL_LINK}>{site.email}</a>
          </div>
          <div className={styles.reachRow}>
            <Icon name="whatsapp" size={20} />
            <a href={waLink()} target="_blank" rel="noopener" onClick={() => track('whatsapp_click', { source: 'contact' })}>
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div>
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
          <div className={styles.directionsBtn}>
            <Button variant="ghost" href={MAPS_LINK}>
              {location.directionsCta}
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.form}>
        <p className={styles.heading}>{contact.form.heading}</p>
        <div className={styles.field}>
          <label htmlFor="contact-name">{contact.form.name.label}</label>
          <input
            id="contact-name"
            type="text"
            placeholder={contact.form.name.placeholder}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className={styles.error}>
              {errors.name}
            </p>
          )}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-message">{contact.form.message.label}</label>
          <textarea
            id="contact-message"
            placeholder={contact.form.message.placeholder}
            rows={4}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className={styles.error}>
              {errors.message}
            </p>
          )}
        </div>
        <Button variant="whatsapp" size="lg" fullWidth onClick={attemptSubmit}>
          {contact.form.submitCta}
        </Button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { booking } from '../lib/content'
import { buildBookingMessage, openWhatsApp, trackBookingSubmit } from '../lib/links'
import SectionHeading from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import styles from './Booking.module.css'

interface FormState {
  name: string
  phone: string
  date: string
  time: string
  duration: string
  guests: string
}

const initial: FormState = { name: '', phone: '', date: '', time: '', duration: '', guests: '' }

function todayIso(): string {
  const d = new Date()
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - offset * 60000)
  return local.toISOString().slice(0, 10)
}

export default function Booking() {
  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Partial<FormState>>({})

  function validate(): Partial<FormState> {
    const next: Partial<FormState> = {}
    if (!form.name.trim()) next.name = booking.errors.name
    const phoneDigits = form.phone.replace(/[\s-]/g, '')
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) next.phone = booking.errors.phone
    if (!form.date || form.date < todayIso()) next.date = booking.errors.date
    if (!form.time) next.time = booking.errors.time
    if (!form.duration) next.duration = booking.errors.duration
    if (!form.guests) next.guests = booking.errors.guests
    return next
  }

  function attemptSubmit() {
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    trackBookingSubmit(form.duration)
    openWhatsApp(
      buildBookingMessage({
        name: form.name.trim(),
        phone: form.phone.replace(/[\s-]/g, ''),
        date: form.date,
        time: form.time,
        duration: form.duration,
        guests: form.guests,
      }),
      'booking_form',
    )
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    attemptSubmit()
  }

  function field<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  return (
    <div className={styles.page}>
      <SectionHeading eyebrow={booking.eyebrow} heading={booking.heading} sub={booking.sub} />
      <p className={styles.priceReminder}>{booking.priceReminder}</p>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="name">{booking.fields.name.label}</label>
          <input
            id="name"
            type="text"
            placeholder={booking.fields.name.placeholder}
            value={form.name}
            onChange={(e) => field('name', e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" role="alert" className={styles.error}>
              {errors.name}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">{booking.fields.phone.label}</label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            placeholder={booking.fields.phone.placeholder}
            value={form.phone}
            onChange={(e) => field('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className={styles.error}>
              {errors.phone}
            </p>
          )}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="date">{booking.fields.date.label}</label>
            <input
              id="date"
              type="date"
              min={todayIso()}
              value={form.date}
              onChange={(e) => field('date', e.target.value)}
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? 'date-error' : undefined}
            />
            {errors.date && (
              <p id="date-error" role="alert" className={styles.error}>
                {errors.date}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="time">{booking.fields.time.label}</label>
            <input
              id="time"
              type="time"
              value={form.time}
              onChange={(e) => field('time', e.target.value)}
              aria-invalid={!!errors.time}
              aria-describedby={errors.time ? 'time-error' : undefined}
            />
            {errors.time && (
              <p id="time-error" role="alert" className={styles.error}>
                {errors.time}
              </p>
            )}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="duration">{booking.fields.duration.label}</label>
            <select
              id="duration"
              value={form.duration}
              onChange={(e) => field('duration', e.target.value)}
              aria-invalid={!!errors.duration}
              aria-describedby={errors.duration ? 'duration-error' : undefined}
            >
              <option value="">—</option>
              {booking.durations.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.duration && (
              <p id="duration-error" role="alert" className={styles.error}>
                {errors.duration}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="guests">{booking.fields.guests.label}</label>
            <select
              id="guests"
              value={form.guests}
              onChange={(e) => field('guests', e.target.value)}
              aria-invalid={!!errors.guests}
              aria-describedby={errors.guests ? 'guests-error' : undefined}
            >
              <option value="">—</option>
              {booking.guestOptions.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.guests && (
              <p id="guests-error" role="alert" className={styles.error}>
                {errors.guests}
              </p>
            )}
          </div>
        </div>

        <Button variant="whatsapp" size="lg" fullWidth onClick={attemptSubmit}>
          {booking.submitCta}
        </Button>
        <p className={styles.privacyNote}>{booking.privacyNote}</p>
      </form>
    </div>
  )
}

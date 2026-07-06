/**
 * ALL outbound links + GA4 event helpers (A7).
 * Executor: every CTA href comes from here — never build wa.me/tel/mailto strings in components.
 * Hard constraint: every "submit" resolves to a wa.me deep link or mailto: — nothing else.
 */

import { site } from './content'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/* ============================== analytics ============================== */

export type TrackedEvent = 'whatsapp_click' | 'call_click' | 'booking_submit'

/** Fire a GA4 event. Safe no-op when gtag is blocked or the ID is still a placeholder. */
export function track(event: TrackedEvent, params: Record<string, string> = {}): void {
  window.gtag?.('event', event, params)
}

/* ============================== plain links ============================== */

export const TEL_LINK = `tel:${site.phoneE164}`
export const MAIL_LINK = `mailto:${site.email}`
export const MAPS_LINK = site.mapsLink
export const MAPS_EMBED_URL = site.mapsEmbedUrl

/* ============================== WhatsApp ============================== */

/** wa.me deep link with a prefilled message (defaults to the generic booking enquiry). */
export function waLink(message: string = site.whatsappDefaultMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export interface BookingDetails {
  name: string
  phone: string
  date: string
  time: string
  duration: string
  guests: string
}

/** Prefilled WhatsApp message for the /booking form submit. */
export function buildBookingMessage(d: BookingDetails): string {
  return [
    'Hello Hotel Hidden Stay 👋',
    'I would like to book a room:',
    `• Name: ${d.name}`,
    `• Phone: ${d.phone}`,
    `• Date: ${d.date}`,
    `• Arrival: ${d.time}`,
    `• Duration: ${d.duration}`,
    `• Guests: ${d.guests}`,
    'Please confirm availability.',
    '',
    `(Sent via the booking form on ${site.domain})`,
  ].join('\n')
}

/** Accepts Indian mobile (10-digit) or landline-with-STD-code numbers, with an
 *  optional +91/91/0 prefix and spaces/dashes/parens — relaxed on purpose. */
export function isValidPhone(raw: string): boolean {
  const digits = raw
    .replace(/[\s\-()]/g, '')
    .replace(/^\+?91/, '')
    .replace(/^0/, '')
  return /^\d{8,10}$/.test(digits)
}

/* ============================== tracked open helpers ============================== */

/** Track + open WhatsApp in a new tab. `source` tags where the click came from
 *  (e.g. 'hero', 'sticky', 'booking_form', 'lp_a', 'lp_b'). */
export function openWhatsApp(message: string | undefined, source: string): void {
  track('whatsapp_click', { source })
  window.open(waLink(message), '_blank', 'noopener')
}

/** Track a phone-call click. Use on tel: anchors' onClick (do not preventDefault). */
export function trackCall(source: string): void {
  track('call_click', { source })
}

/** Track a booking form submit (fire right before opening WhatsApp). */
export function trackBookingSubmit(duration: string): void {
  track('booking_submit', { duration })
}

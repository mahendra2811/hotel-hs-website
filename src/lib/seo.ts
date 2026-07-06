/**
 * Per-page titles + meta descriptions (A7).
 * Layout calls applySeo() on every route change — executor should not re-implement.
 */

export type PageKey = 'home' | 'booking' | 'contact' | 'cafe' | 'notFound'

export const seo: Record<PageKey, { title: string; description: string }> = {
  home: {
    title: 'Hotel Hidden Stay — Couple Friendly Hotel in Jodhpur | Rooms from ₹799',
    description:
      'Couple friendly hotel in Jodhpur with 100% private, safe & secure budget rooms from ₹799. Short stay 3–7 hours or overnight, local ID accepted. Book on WhatsApp.',
  },
  booking: {
    title: 'Book a Private Short Stay in Jodhpur — Hotel Hidden Stay',
    description:
      'Book a safe & private couple friendly room in Jodhpur from ₹799. Choose 3–7 hours or overnight, confirm instantly on WhatsApp. Local ID accepted.',
  },
  contact: {
    title: 'Contact Hotel Hidden Stay — Jodhpur | Call, WhatsApp or Visit',
    description:
      'Reach Hotel Hidden Stay in Masuriya, Jodhpur — call +91 96108 68012, message on WhatsApp or get directions. Private couple friendly stays from ₹799.',
  },
  cafe: {
    title: 'In-Room Cafe Menu — Hotel Hidden Stay Jodhpur',
    description:
      'Order tea, coffee, shakes, pizza, burgers and more to your room at Hotel Hidden Stay Jodhpur. In-room dining for every private short stay.',
  },
  notFound: {
    title: 'Page Not Found — Hotel Hidden Stay',
    description: 'This page does not exist. Find private couple friendly stays in Jodhpur from ₹799.',
  },
}

export function pageKeyFromPath(pathname: string): PageKey {
  switch (pathname) {
    case '/':
      return 'home'
    case '/booking':
      return 'booking'
    case '/contact':
      return 'contact'
    case '/cafe':
      return 'cafe'
    default:
      return 'notFound'
  }
}

/** Set document title + meta description for the current page. */
export function applySeo(key: PageKey): void {
  const { title, description } = seo[key]
  document.title = title
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (meta) meta.content = description
}

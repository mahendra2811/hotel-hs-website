/**
 * SINGLE SOURCE OF TRUTH for every string on the site (A4).
 * Executor: NEVER hardcode copy inside components — import from here.
 * If a string is genuinely missing, ADD IT HERE in the same tone.
 *
 * Tone: premium, romantic, discreet, safety-forward. Never explicit or crude.
 * Facts below (address, phone, price, eligibility, amenities) are verbatim — do not edit.
 */

/* ============================== icons ==============================
 * Icon names reference src/components/common/icons.tsx (inline gold line SVGs). */
export type IconName =
  | 'lock'
  | 'shield'
  | 'idCard'
  | 'hearts'
  | 'bed'
  | 'pillow'
  | 'tv'
  | 'snowflake'
  | 'wifi'
  | 'shower'
  | 'cctv'
  | 'parking'
  | 'mapPin'
  | 'phone'
  | 'mail'
  | 'whatsapp'
  | 'clock'
  | 'cup'
  | 'arrowLeft'
  | 'arrowRight'
  | 'close'
  | 'zoom'

/* ============================== site facts ============================== */

export const site = {
  name: 'Hotel Hidden Stay',
  domain: 'hotelhiddenstay.com',
  url: 'https://hotelhiddenstay.com',
  phoneDisplay: '+91 96108 68012',
  phoneE164: '+919610868012',
  whatsappNumber: '919610868012', // wa.me format: country code + number, no "+"
  email: 'hotelhiddenstay@gmail.com',
  addressLines: [
    'A-1, 1st Floor, UIT Colony, Masuriya',
    'near Dalhe Khan Ki Chaki Circle',
    'Jodhpur, Rajasthan 342003',
    '(above Heera Sweets)',
  ],
  addressFull:
    'A-1, 1st Floor, UIT Colony, Masuriya, near Dalhe Khan Ki Chaki Circle, Jodhpur, Rajasthan 342003 (above Heera Sweets)',
  mapsLink: 'https://maps.app.goo.gl/62b2biFJzYKE5zdu5',
  // Query-based embed needs no API key. Owner may swap for the exact place embed later.
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=' +
    encodeURIComponent('Hotel Hidden Stay, A-1, UIT Colony, Masuriya, Jodhpur, Rajasthan 342003') +
    '&z=16&output=embed',
  priceFrom: '₹799',
  priceFromQualifier: 'for 2–3 hours',
  eligibilityLine: '18+ couples welcome · Local ID accepted',
  // Default message for generic WhatsApp CTAs (sticky, contact)
  whatsappDefaultMessage:
    'Hello Hotel Hidden Stay 👋 I would like to book a private stay. Could you share availability?\n\n(Sent via hotelhiddenstay.com)',
} as const

/* ============================== images ============================== */

export type ImageBase =
  | 'hero'
  | 'room-1'
  | 'room-2'
  | 'room-3'
  | 'trust-bg'
  | 'pricing-bg'
  | 'gallery-1'
  | 'gallery-2'
  | 'location-bg'
  | 'cta-bg'
  | 'cafe-food'
  | 'lp-hero'

/** Fixed public paths (A6). mobile = 4:5, desktop = 16:9, swap at 768px. */
export function imagePaths(base: ImageBase): { mobile: string; desktop: string } {
  return {
    mobile: `/images/${base}-mobile.webp`,
    desktop: `/images/${base}-desktop.webp`,
  }
}

export const brand = {
  logo: '/brand/logo.png',
  logoAlt: 'Hotel Hidden Stay logo',
  cafeMenu: '/brand/cafe-menu.jpeg',
  cafeMenuAlt: 'Hidden Stay Cafe menu — tap to zoom',
} as const

/* ============================== navigation ============================== */

export const nav = {
  links: [
    { label: 'Home', to: '/' },
    { label: 'Booking', to: '/booking' },
    { label: 'Cafe', to: '/cafe' },
    { label: 'Contact', to: '/contact' },
  ],
  cta: 'Book Now',
} as const

/* ============================== home sections ============================== */

export const hero = {
  eyebrow: 'Private · Discreet · Couple Friendly',
  h1: 'Your Private Escape in the Heart of Jodhpur',
  subhead:
    'A discreet, couple friendly hotel in Jodhpur with clean, comfortable rooms from ₹799 — book a short stay of 3–7 hours or overnight. Local ID accepted, privacy guaranteed.',
  ctaPrimary: 'Book Now',
  ctaSecondary: 'View the Room', // anchors to #room (RoomCarousel)
  imageAlt: 'Warmly lit private hotel room with a made bed and soft rose-gold ambience',
} as const

export const trust = {
  items: [
    {
      icon: 'lock' as IconName,
      title: '100% Privacy',
      blurb: 'Your stay is your business. No questions, no judgement.',
    },
    {
      icon: 'shield' as IconName,
      title: 'Safe & Secure',
      blurb: '24/7 CCTV in common areas and a secure, well-kept property.',
    },
    {
      icon: 'idCard' as IconName,
      title: 'Local ID Accepted',
      blurb: 'Aadhaar, driving licence or any valid government ID works.',
    },
    {
      icon: 'hearts' as IconName,
      title: 'Couples Welcome 18+',
      blurb: 'Married or unmarried — every couple deserves a safe & private stay.',
    },
  ],
} as const

export const roomCarousel = {
  heading: 'One Room, Made for Two',
  sub: 'Every stay gets the same care: fresh sheets, warm light, complete quiet.',
  slides: [
    {
      imageBase: 'room-1' as ImageBase,
      title: 'The Room',
      caption: 'A calm, spotless space with a spring mattress, a large AC duvet and soft lighting.',
      alt: 'Private hotel room in Jodhpur with a neatly made double bed and warm lamps',
    },
    {
      imageBase: 'room-2' as ImageBase,
      title: 'Cozy Corner',
      caption: 'Smart TV with streaming apps, ducted AC and high-speed WiFi — settle in and slow down.',
      alt: 'Cozy corner of the room with a smart TV and soft seating',
    },
    {
      imageBase: 'room-3' as ImageBase,
      title: 'Bathroom & Comfort',
      caption: 'Western bathroom with a hot shower, fresh towels and toiletries, ready when you arrive.',
      alt: 'Clean western-style bathroom with shower and fresh towels',
    },
  ],
} as const

export const pricing = {
  eyebrow: 'Honest Pricing',
  heading: 'A Private Stay, From ₹799',
  price: '₹799',
  priceQualifier: 'from',
  priceDuration: 'for a private 2–3 hour stay',
  extendedNote:
    'Staying longer? 4, 6 and 7-hour slots and overnight stays are available — ask us for extended-stay rates on WhatsApp.',
  reassurance: 'Pay for the hours you need — nothing more.',
  cta: 'Check Availability', // → /booking
} as const

export const amenities = {
  eyebrow: 'Amenities',
  heading: 'Everything You Need for a Comfortable Stay',
  sub: 'Thoughtfully kept, always clean.',
  /** 8 tiles for the 4×2 grid (2 per group). */
  highlights: [
    { icon: 'bed' as IconName, label: 'Spring mattress & large AC duvet' },
    { icon: 'pillow' as IconName, label: 'Clean sheets, pillows & cushions' },
    { icon: 'tv' as IconName, label: 'Smart TV with streaming apps' },
    { icon: 'snowflake' as IconName, label: 'Ducted AC + 24/7 power backup' },
    { icon: 'wifi' as IconName, label: 'High-speed WiFi' },
    { icon: 'shower' as IconName, label: 'Hot shower, towels & toiletries' },
    { icon: 'cctv' as IconName, label: 'CCTV in common areas only' },
    { icon: 'parking' as IconName, label: 'Secure parking & purified water' },
  ],
  footnote: 'Extra bed available on request. Ask us anything on WhatsApp.',
  /** Full verbatim groups — keep for detail lists (e.g. Contact/Booking asides). */
  groups: [
    {
      title: 'Room Comforts',
      items: [
        'Spring mattress',
        'Large AC duvet',
        'Clean sheets',
        '2 large pillows + 2 cushions',
        'Extra bed on request',
      ],
    },
    {
      title: 'Electronics',
      items: [
        'Android/Smart TV with streaming apps',
        'Ducted AC',
        'High-speed WiFi',
        '24/7 inverter backup',
      ],
    },
    {
      title: 'Bathroom',
      items: [
        'Western style',
        'Shower',
        'Geyser',
        'Exhaust',
        'Hand wash',
        'Fresh towels',
        'Soap & shampoo',
      ],
    },
    {
      title: 'Security',
      items: [
        '24/7 CCTV in common areas only',
        'Secure parking',
        'Purified water',
        '100% privacy',
      ],
    },
  ],
} as const

export const cafeTeaser = {
  eyebrow: 'Hidden Stay Cafe',
  heading: 'Cravings, Delivered to Your Room',
  blurb:
    'Hot food and cold drinks from our in-house cafe, brought straight to your door — no need to step out.',
  categories: [
    'Tea & Coffee',
    'Shakes',
    'Chowmein',
    'Maggie',
    'Pasta',
    'Sandwiches',
    'Fries',
    'Manchurian',
    'Burgers',
    'Pizza',
    'Cold Drinks',
  ],
  cta: 'See the Cafe Menu', // → /cafe
  imageAlt: 'Fresh cafe food — burgers, fries and cold drinks on a dark table',
} as const

export const gallery = {
  eyebrow: 'Gallery',
  heading: 'Take a Look Around',
  sub: 'A glimpse of your private space.',
  items: [
    { imageBase: 'gallery-1' as ImageBase, alt: 'Romantic room ambience with warm lamps and rose accents' },
    { imageBase: 'gallery-2' as ImageBase, alt: 'Comfort details — cushions, duvet and soft lighting' },
    { imageBase: 'room-1' as ImageBase, alt: 'The room — double bed with fresh white sheets' },
    { imageBase: 'room-2' as ImageBase, alt: 'Cozy corner with smart TV' },
    { imageBase: 'room-3' as ImageBase, alt: 'Western bathroom with hot shower' },
    { imageBase: 'cafe-food' as ImageBase, alt: 'In-room cafe food and drinks' },
  ],
} as const

export const location = {
  eyebrow: 'Find Us',
  heading: 'Easy to Find, Easy to Reach',
  blurb:
    'We are on the 1st floor above Heera Sweets, near Dalhe Khan Ki Chaki Circle in Masuriya — a short ride from anywhere in Jodhpur.',
  directionsCta: 'Get Directions',
  callCta: 'Call Us',
  mailCta: 'Email Us',
  mapTitle: 'Hotel Hidden Stay on Google Maps',
} as const

export const finalCta = {
  line: 'Some moments deserve a place of their own.',
  sub: 'Book a safe & private stay in Jodhpur — from ₹799, on WhatsApp, in under a minute.',
  cta: 'Book Your Private Stay',
} as const

/* ============================== booking page ============================== */

export const booking = {
  eyebrow: 'Booking',
  heading: 'Book Your Stay',
  sub: 'Fill this in and we will confirm on WhatsApp — it takes under a minute.',
  fields: {
    name: { label: 'Your name', placeholder: 'e.g. Rahul' },
    phone: { label: 'Phone number', placeholder: 'Mobile or landline number' },
    date: { label: 'Date' },
    time: { label: 'Arrival time' },
    duration: { label: 'How long?' },
    guests: { label: 'Guests' },
  },
  durations: ['3 hours', '4 hours', '6 hours', '7 hours', 'Overnight'],
  guestOptions: ['1', '2', '2 + extra bed'],
  errors: {
    name: 'Please tell us your name.',
    phone: 'Enter a valid phone number.',
    date: 'Pick a date from today onwards.',
    time: 'Pick an arrival time.',
    duration: 'Please choose a duration.',
    guests: 'Please choose the number of guests.',
  },
  submitCta: 'Confirm on WhatsApp',
  privacyNote:
    'No payment now, no account needed. Your details go only into your WhatsApp message to us.',
  priceReminder: 'Rooms from ₹799 (2–3 hrs) · extended-stay rates on request',
} as const

/* ============================== contact page ============================== */

export const contact = {
  eyebrow: 'Contact',
  heading: 'Talk to Us',
  about:
    'Hotel Hidden Stay is a private, couple friendly short-stay hotel in Jodhpur. We keep it simple: clean rooms, honest prices from ₹799, local ID accepted, and complete discretion — whether you stay 3 hours or the whole night.',
  addressHeading: 'Visit Us',
  reachHeading: 'Reach Us',
  form: {
    heading: 'Send a Quick Message',
    name: { label: 'Your name', placeholder: 'e.g. Priya' },
    message: { label: 'Your message', placeholder: 'Ask us anything — timings, rates, directions…' },
    submitCta: 'Send on WhatsApp',
    errors: {
      name: 'Please tell us your name.',
      message: 'Please write a short message.',
    },
  },
} as const

/* ============================== cafe page ============================== */

export const cafePage = {
  eyebrow: 'In-Room Dining',
  heading: 'The Hidden Stay Cafe',
  blurb:
    'From steaming chai to cheesy pizza — order to your room any time during your stay.',
  menuHint: 'Tap the menu to zoom.',
  orderNote: 'To order: message us on WhatsApp or call reception.',
  whatsappCta: 'Order on WhatsApp',
  callCta: 'Call Reception',
  whatsappOrderMessage:
    'Hello 👋 I am staying at Hotel Hidden Stay and would like to order from the cafe.\n\n(Sent via hotelhiddenstay.com)',
} as const

/* ============================== 404 ============================== */

export const notFound = {
  code: '404',
  title: 'This page slipped away quietly.',
  line: 'The page you are looking for does not exist — but your private stay does.',
  cta: 'Back to Home',
} as const

/* ============================== footer ============================== */

export const footer = {
  tagline: 'A private, couple friendly stay in Jodhpur — from ₹799.',
  quickLinksHeading: 'Explore',
  contactHeading: 'Contact',
  eligibilityNote: '18+ couples only · Local ID accepted',
  copyright: 'Hotel Hidden Stay. All rights reserved.', // prefix with "© {year} " in component
} as const

/* ============================== sticky CTAs ============================== */

export const sticky = {
  whatsappAria: 'Chat with us on WhatsApp',
  bookNowLabel: 'Book Now · from ₹799',
} as const

/* ============================== landing page (lp.html) ============================== */

export interface LpVariantCopy {
  eyebrow: string
  h1: string
  sub: string
}

export const lpContent = {
  /** Variant A — "Privacy First": leads with discretion / safety / ID reassurance. */
  a: {
    eyebrow: 'Discreet · Safe · Judgement-free',
    h1: 'A Private Room in Jodhpur. No Questions Asked.',
    sub: 'Couple friendly and 100% private, with local ID accepted. Book a safe stay of 3–7 hours or overnight — confirmed on WhatsApp in minutes.',
  } as LpVariantCopy,
  /** Variant B — "Budget First": leads with ₹799 / value / comfort. */
  b: {
    eyebrow: 'Comfort from ₹799',
    h1: 'A Clean, Private AC Room in Jodhpur — from ₹799',
    sub: 'Why pay for a full night? Book a comfortable private room for just the hours you need. Couples welcome, local ID accepted.',
  } as LpVariantCopy,
  heroImageAlt: 'Warmly lit private hotel room in Jodhpur',
  trustStrip: ['100% Private', 'Local ID Accepted', 'Safe & Secure · 24/7 CCTV', 'Couples Welcome 18+'],
  price: {
    amount: '₹799',
    qualifier: 'from · 2–3 hours',
    line: 'Private AC room in Jodhpur — pay for the hours you need. Extended-stay and overnight rates on request.',
  },
  amenitiesHeading: 'What you get',
  amenities: [
    'Ducted AC room',
    'Smart TV + high-speed WiFi',
    'Hot shower, towels & toiletries',
    'Fresh, clean sheets — every stay',
    'Secure parking',
    'In-room cafe food & drinks',
  ],
  faqHeading: 'Quick answers',
  faq: [
    {
      q: 'Which ID do I need?',
      a: 'Any valid local government ID — Aadhaar, driving licence or voter ID. Unmarried couples 18+ are welcome.',
    },
    {
      q: 'Is it really private?',
      a: 'Yes. CCTV covers common areas only — never rooms. Your visit stays between us.',
    },
    {
      q: 'What timings can I book?',
      a: 'Slots of 3, 4, 6 or 7 hours, or overnight. From ₹799 for 2–3 hours; ask on WhatsApp for extended-stay rates.',
    },
    {
      q: 'Is parking available?',
      a: 'Yes — secure on-site parking, covered by CCTV.',
    },
  ],
  ctas: {
    whatsapp: 'Book on WhatsApp',
    call: 'Call Now',
  },
  finalLine: 'Your private stay in Jodhpur is one message away.',
  whatsappMessage:
    'Hello Hotel Hidden Stay 👋 I saw your ad and would like to book a private stay. Could you share availability?\n\n(Sent via hotelhiddenstay.com)',
} as const

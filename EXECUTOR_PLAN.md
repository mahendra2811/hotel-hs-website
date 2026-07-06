# EXECUTOR_PLAN — Hotel Hidden Stay

Work top to bottom, one item at a time. Every item's full contract is the
`TODO(executor)` comment in the referenced file — read it before coding.
Copy ONLY from `src/lib/content.ts`; links ONLY from `src/lib/links.ts`;
colors/spacing ONLY from `src/styles/theme.css` vars (never raw hex).
After every ~3 items: `npx tsc --noEmit && npm run build` — never leave it red.

## Already done (do not redo, do not restructure)

- Vite dual entry (`index.html` + `lp.html`), routing in `src/main.tsx`, Layout
  wiring (SEO + scroll-to-top), theme tokens, all copy in content.ts, links.ts
  helpers, seo.ts, robots.txt, sitemap.xml, gray placeholder images, GA4 + JSON-LD.

## Checklist

- [x] 1. `src/styles/theme.css` — add nothing unless a var is genuinely missing; skim it so you know every token available.
- [x] 2. `src/components/common/icons.tsx` — real line-art paths for all 22 `IconName`s (24×24, stroke 1.5, currentColor).
- [x] 3. `src/components/common/Button.tsx` + `.module.css` — 3 variants, 2 sizes, 3D lift per contract.
- [x] 4. `src/components/common/SectionHeading.tsx` + `.module.css` — eyebrow/h2/sub, left + center align.
- [x] 5. `src/components/common/ScrimImage.tsx` + `.module.css` — scrim overlays (left/bottom/none); picture logic already written.
- [x] 6. `src/components/common/IconTile.tsx` + `.module.css` — gold icon circle + title + blurb.
- [x] 7. `src/components/common/Lightbox.tsx` + `.module.css` — overlay, ESC/backdrop close, prev/next, scroll lock, a11y.
- [x] 8. `src/components/layout/Navbar.tsx` + `.module.css` — fixed bar, scroll-solid, desktop links, mobile overlay menu (`nav.*`).
- [x] 9. `src/components/layout/Footer.tsx` + `.module.css` — 3 cols, `footer.*` + `site.addressLines` + TEL/MAIL links.
- [x] 10. `src/components/sticky/WhatsAppSticky.tsx` + `.module.css` — green pulse circle bottom-right, `openWhatsApp(undefined,'sticky')`.
- [x] 11. `src/components/sticky/BookNowSticky.tsx` + `.module.css` — bottom-left bar/pill → /booking, hidden on /booking.
- [x] 12. Verify: `npx tsc --noEmit && npm run build`; check stickies + navbar on 360px width reasoning (no browser).
- [x] 13. `src/components/home/Hero.tsx` + `.module.css` — full-bleed hero, scrims, 2 CTAs, tilt + entrance motion (`hero.*`).
- [x] 14. `src/components/home/TrustRow.tsx` + `.module.css` — 4 IconTiles from `trust.items`, 2×2 → 4-col.
- [x] 15. `src/components/home/RoomCarousel.tsx` + `.module.css` — id="room", 3 slides, arrows/dots/swipe (`roomCarousel.*`).
- [x] 16. `src/components/home/PricingCard.tsx` + `.module.css` — ₹799 card over pricing-bg, CTA → /booking (`pricing.*`).
- [x] 17. `src/components/home/AmenitiesGrid.tsx` + `.module.css` — 8 tiles from `amenities.highlights`, 2-col → 4×2.
- [x] 18. `src/components/home/CafeTeaser.tsx` + `.module.css` — colorful band, category chips, CTA → /cafe (`cafeTeaser.*`).
- [x] 19. `src/components/home/Gallery.tsx` + `.module.css` — 2-col lazy grid + Lightbox (`gallery.items`).
- [x] 20. `src/components/home/LocationSection.tsx` + `.module.css` — address + maps iframe + 3 ghost CTAs (`location.*`).
- [x] 21. `src/components/home/FinalCta.tsx` + `.module.css` — closing band over cta-bg, big WhatsApp CTA (`finalCta.*`).
- [x] 22. `src/pages/Booking.tsx` + `.module.css` — validated form → `buildBookingMessage` → `openWhatsApp` (`booking.*`).
- [x] 23. `src/pages/Contact.tsx` + `.module.css` — about + reach rows + big map + mini form (`contact.*`).
- [x] 24. `src/pages/Cafe.tsx` + `.module.css` — hero band + large zoomable menu image + order CTAs (`cafePage.*`, `brand.cafeMenu`).
- [x] 25. `src/pages/NotFound.tsx` + `.module.css` — 404 per contract (`notFound.*`).
- [x] 26. `src/lp/LandingPage.tsx` — full 7-section flow, variant copy already wired (`lpContent.*`). NO router/framer-motion imports.
- [x] 27. `src/lp/lp.css` — style all `.lp-*` sections, mobile-first, CSS transitions only.
- [x] 28. Final pass: run the acceptance checklist below; fix failures; final `npm run build`.

## Acceptance checklist (all must pass)

- [x] `npx tsc --noEmit && npm run build` green; `dist/` contains `index.html` AND `lp.html`.
- [x] Only external requests: Google Fonts, Google Maps embed, googletagmanager (GA4). Nothing else.
- [x] Every CTA/submit resolves to `wa.me`, `tel:`, `mailto:` or an internal route — no other form action anywhere.
- [x] Usable at 360px and 1440px (mobile-first styles written at base, overrides at 768/1024).
- [x] WhatsAppSticky (bottom-right) and BookNowSticky (bottom-left) never overlap; page bottom padded via `--sticky-clearance`.
- [x] Cafe menu image opens in Lightbox (tap-to-zoom) on /cafe.
- [x] `prefers-reduced-motion` respected in every animation (theme.css kill-switch intact + JS motion guarded).
- [x] No lorem ipsum / placeholder text anywhere — all copy from content.ts.
- [x] `lp.html?v=b` renders the Budget-First variant; default is Privacy-First.
- [x] LP bundle stays <100KB JS; LP hero eager, everything else lazy.
- [x] No raw hex in component CSS; no new npm packages; no three.js.

## Owner follow-ups (not executor tasks)

- Replace `G-XXXXXXXXXX` GA4 ID in `index.html` + `lp.html`.
- Replace gray `/public/images/*.webp` with generated photos (hhs-prompts/image-prompts/, exact filenames given there).
- Replace placeholder `/public/brand/cafe-menu.jpeg` with the real menu photo.
- JSON-LD geo coordinates in `index.html` are approximate — swap in exact ones.
- Extended-stay prices intentionally say "ask us" — update `content.ts` when real numbers are fixed.

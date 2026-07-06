/**
 * GA4 bootstrap. Reads VITE_GA4_ID from the environment (see .env.example).
 * Missing/empty → no-op: no script tag, no external request at all.
 * Call once from each entry point (main.tsx and lp/lp-main.tsx).
 */

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

export function initAnalytics(): void {
  const id = import.meta.env.VITE_GA4_ID
  if (!id) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)
}

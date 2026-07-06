/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** GA4 Measurement ID, e.g. G-XXXXXXXXXX. Unset/empty → analytics stays off. */
  readonly VITE_GA4_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

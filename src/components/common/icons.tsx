import type { IconName } from '../../lib/content'

export interface IconProps {
  name: IconName
  size?: number
  className?: string
}

/** 24x24 line-art paths, stroke=currentColor. Colored gold via CSS `color`. */
function paths(name: IconName) {
  switch (name) {
    case 'lock':
      return (
        <>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </>
      )
    case 'shield':
      return <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
    case 'idCard':
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="11" r="1.75" />
          <path d="M5.5 16c0-1.6 1.4-2.5 3-2.5s3 .9 3 2.5" />
          <path d="M14 9.5h4M14 13h4M14 16h2.5" />
        </>
      )
    case 'hearts':
      return <path d="M12 20s-7-4.35-9.5-8.7C.9 8 2.6 5 5.6 5c1.7 0 3.1.9 3.9 2.2C10.3 5.9 11.7 5 13.4 5c3 0 4.7 3 3.1 6.3C14 15.65 12 20 12 20z" />
    case 'bed':
      return (
        <>
          <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
          <path d="M3 18v2M21 18v2" />
          <path d="M3 12V8a2 2 0 0 1 2-2h5v6" />
          <path d="M13 12V6h4a2 2 0 0 1 2 2v4" />
        </>
      )
    case 'pillow':
      return <path d="M4 8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8z M9 8c1.5 1.5 4.5 1.5 6 0" />
    case 'tv':
      return (
        <>
          <rect x="3" y="5" width="18" height="13" rx="2" />
          <path d="M8 21h8M12 18v3" />
        </>
      )
    case 'snowflake':
      return (
        <>
          <path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5" />
          <path d="M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2" />
        </>
      )
    case 'wifi':
      return (
        <>
          <path d="M3 8.5a15 15 0 0 1 18 0" />
          <path d="M6.5 12.5a10 10 0 0 1 11 0" />
          <path d="M10 16.3a5 5 0 0 1 4 0" />
          <circle cx="12" cy="19.5" r="1" fill="currentColor" stroke="none" />
        </>
      )
    case 'shower':
      return (
        <>
          <path d="M6 8h11a3 3 0 0 0-3-5 3 3 0 0 0-3 2" />
          <path d="M4 8h16" />
          <path d="M8 12v1M12 12v1M16 12v1M8 16v1M12 16v1M16 16v1M10 20v1M14 20v1" />
        </>
      )
    case 'cctv':
      return (
        <>
          <path d="M3 7l11-3v5L3 11V7z" />
          <path d="M14 6l6-1v6l-6-1" />
          <path d="M7 11v3a2 2 0 0 0 2 2h1" />
          <circle cx="10" cy="19" r="1.5" />
        </>
      )
    case 'parking':
      return (
        <>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M9 16V7h3.5a3 3 0 0 1 0 6H9" />
        </>
      )
    case 'mapPin':
      return (
        <>
          <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </>
      )
    case 'phone':
      return <path d="M5 4h3.5l1.5 5-2 1.5a11 11 0 0 0 5.5 5.5L15 14l5 1.5V19a2 2 0 0 1-2 2C10.5 21 3 13.5 3 6a2 2 0 0 1 2-2z" />
    case 'mail':
      return (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M4 6.5l8 6 8-6" />
        </>
      )
    case 'whatsapp':
      return (
        <path
          fill="currentColor"
          stroke="none"
          d="M12.03 2.5c-5.25 0-9.5 4.25-9.5 9.5 0 1.68.44 3.25 1.2 4.62L2.5 21.5l5.02-1.19a9.44 9.44 0 0 0 4.51 1.15h.01c5.25 0 9.5-4.25 9.5-9.5s-4.25-9.46-9.51-9.46zm5.55 13.4c-.24.66-1.38 1.26-1.9 1.33-.49.07-1.1.1-1.78-.11-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09.99-2.37.26-.28.57-.35.76-.35h.55c.18 0 .42-.07.65.5.24.58.81 2 .88 2.15.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.09 1.66.78 1.94.92.28.14.47.21.54.33.07.12.07.68-.16 1.34z"
        />
      )
    case 'clock':
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </>
      )
    case 'cup':
      return (
        <>
          <path d="M5 4h11v9a5.5 5.5 0 0 1-11 0V4z" />
          <path d="M16 7h1.5a2.5 2.5 0 0 1 0 5H16" />
          <path d="M4 20h13" />
        </>
      )
    case 'arrowLeft':
      return <path d="M15 5l-7 7 7 7" />
    case 'arrowRight':
      return <path d="M9 5l7 7-7 7" />
    case 'close':
      return <path d="M6 6l12 12M18 6L6 18" />
    case 'zoom':
      return (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M20 20l-4.5-4.5M8 10.5h5M10.5 8v5" />
        </>
      )
  }
}

export function Icon({ name, size = 24, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-icon={name}
    >
      {paths(name)}
    </svg>
  )
}

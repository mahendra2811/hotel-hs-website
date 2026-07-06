import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './icons'
import styles from './Button.module.css'

export interface ButtonProps {
  variant?: 'primary' | 'ghost' | 'whatsapp'
  size?: 'md' | 'lg'
  to?: string
  href?: string
  onClick?: () => void
  fullWidth?: boolean
  children: ReactNode
}

export default function Button({ variant = 'primary', size = 'md', to, href, onClick, fullWidth, children }: ButtonProps) {
  const className = [styles.button, styles[variant], styles[size], fullWidth ? styles.fullWidth : '']
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {variant === 'whatsapp' && <Icon name="whatsapp" size={20} />}
      <span>{children}</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={className} onClick={onClick}>
        {content}
      </Link>
    )
  }
  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      >
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  )
}

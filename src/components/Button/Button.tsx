import type { ReactNode } from 'react'
import { Link } from 'react-router'
import './Button.css'

type Variant = 'primary' | 'ghost'

type ButtonLinkProps = {
  to: string
  variant?: Variant
  children: ReactNode
}

type ButtonProps = {
  type: 'button' | 'submit'
  variant?: Variant
  disabled?: boolean
  children: ReactNode
}

const classFor = (variant: Variant) => `button button--${variant}`

export function ButtonLink({ to, variant = 'primary', children }: ButtonLinkProps) {
  return (
    <Link to={to} className={classFor(variant)}>
      {children}
      <span className="button__arrow" aria-hidden="true">
        →
      </span>
    </Link>
  )
}

export function Button({ type, variant = 'primary', disabled = false, children }: ButtonProps) {
  return (
    <button type={type} className={classFor(variant)} disabled={disabled}>
      {children}
      <span className="button__arrow" aria-hidden="true">
        →
      </span>
    </button>
  )
}

import type { ReactNode } from 'react'
import './PageHeader.css'

type PageHeaderProps = {
  eyebrow: string
  title: string
  accent: string
  children?: ReactNode
}

export function PageHeader({ eyebrow, title, accent, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      <p className="eyebrow reveal">{eyebrow}</p>
      <h1 className="page-header__title reveal delay-1">
        {title} <em>{accent}</em>
      </h1>
      {children === undefined ? null : <div className="page-header__lead reveal delay-2">{children}</div>}
    </header>
  )
}

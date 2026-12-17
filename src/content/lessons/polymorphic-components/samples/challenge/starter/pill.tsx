import type { ReactNode } from 'react'

type PillProps = { tone?: 'plain' | 'strong'; href?: string; onClick?: () => void; children: ReactNode }

export function Pill({ tone = 'plain', href, onClick, children }: PillProps) {
  const look = `pill ${tone}`
  if (href) return <a href={href} className={look}>{children}</a>
  if (onClick) return <button onClick={onClick} className={look}>{children}</button>
  return <span className={look}>{children}</span>
}

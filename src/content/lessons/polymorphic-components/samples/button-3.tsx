import NextLink from 'next/link'
import type { ReactNode } from 'react'

type ButtonProps = { tone?: 'loud' | 'quiet'; to?: string; href?: string; disabled?: boolean; onClick?: () => void; children: ReactNode }

export function Button({ tone = 'quiet', to, href, disabled, onClick, children }: ButtonProps) {
  const look = `button ${tone}`
  if (to) return <NextLink href={to} className={look}>{children}</NextLink>
  if (href) return <a href={href} className={look}>{children}</a>
  return <button type="button" disabled={disabled} onClick={onClick} className={look}>{children}</button>
}

export function Concert() {
  return (
    <li>
      Friday: The Blue Notes
      <Button to="/concerts/12" tone="loud" disabled>Tickets</Button>
      <Button href="/programme.pdf">Programme</Button>
    </li>
  )
}

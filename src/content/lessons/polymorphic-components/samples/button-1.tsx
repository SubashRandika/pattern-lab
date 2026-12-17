import type { ComponentProps } from 'react'

export function Button({ tone = 'quiet', ...rest }: ComponentProps<'button'> & { tone?: 'loud' | 'quiet' }) {
  return <button type="button" className={`button ${tone}`} {...rest} />
}

export function Concert() {
  return (
    <li>
      Friday: The Blue Notes
      <Button tone="loud" onClick={() => window.open('/concerts/12', '_self')}>Tickets</Button>
    </li>
  )
}

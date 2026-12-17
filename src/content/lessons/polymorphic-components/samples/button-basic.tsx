import type { ElementType, ReactNode } from 'react'

type ButtonProps = { as?: ElementType; tone?: 'loud' | 'quiet'; children: ReactNode; [other: string]: unknown }

export function Button({ as: Tag = 'button', tone = 'quiet', ...rest }: ButtonProps) {
  return <Tag className={`button ${tone}`} {...rest} />
}

export function Concert() {
  return (
    <li>
      Friday: The Blue Notes
      <Button as="a" href="/concerts/12" tone="loud">Tickets</Button>
      <Button as="a" href="/programme.pdf" download>Programme</Button>
      <Button onClick={() => console.log('Saved')}>Remember</Button>
    </li>
  )
}

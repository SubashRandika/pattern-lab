// features/boats/boat-card.tsx
import type { ReactNode } from 'react'

type Props = { name: string; children: ReactNode }

export function BoatCard({ name, children }: Props) {
  return (
    <article>
      <h2>{name}</h2>
      {children}
    </article>
  )
}

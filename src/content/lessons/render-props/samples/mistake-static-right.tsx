import type { ReactNode } from 'react'

function Card({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}

export const welcome = <Card><p>Welcome!</p></Card>

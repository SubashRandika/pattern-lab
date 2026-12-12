import type { ReactNode } from 'react'

type CardProps = { title: string; actions?: ReactNode; children: ReactNode }

export function Card({ title, actions, children }: CardProps) {
  return (
    <section>
      <header>
        <h2>{title}</h2>
        {actions}
      </header>
      {children}
    </section>
  )
}

export function App() {
  return (
    <Card title="Team" actions={<button>Invite</button>}>
      <p>Two people</p>
    </Card>
  )
}

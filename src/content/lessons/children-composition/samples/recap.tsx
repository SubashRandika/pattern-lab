import type { ReactNode } from 'react'

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Members() {
  return <ul><li>Ada</li><li>Grace</li></ul>
}

export function App() {
  return (
    <Card title="Team">
      <Members />
    </Card>
  )
}

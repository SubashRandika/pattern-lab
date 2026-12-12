import { useState, type ReactNode } from 'react'

export function Card({ title, children }: { title: string; children: ReactNode }) {
  const [pinned, setPinned] = useState(false)
  return (
    <section style={{ border: pinned ? '4px solid' : '1px solid', padding: 12 }}>
      <h2>{title}</h2>
      <button aria-pressed={pinned} onClick={() => setPinned(!pinned)}>Pin</button>
      {children}
    </section>
  )
}

export function Members() {
  const names = ['Ada', 'Grace', 'Alan']
  return <ul>{names.map((name) => <li key={name}>{name}</li>)}</ul>
}

export function App() {
  return (
    <Card title="Team">
      <Members />
    </Card>
  )
}

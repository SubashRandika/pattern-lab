import type { ReactNode } from 'react'

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function App() {
  return (
    <>
      <Card title="Plan">
        <p>You are on the free plan. <a href="/plans">Compare plans</a></p>
      </Card>
      <Card title="Team">
        <button>Invite</button>
        <ul><li>Ada</li><li>Grace</li></ul>
      </Card>
    </>
  )
}

import { useState, type ReactNode } from 'react'

export function Page() {
  const [saved, setSaved] = useState(false)
  const Card = ({ children }: { children: ReactNode }) => <section>{children}</section>
  return (
    <Card>
      <input aria-label="Name" />
      <button onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save'}</button>
    </Card>
  )
}

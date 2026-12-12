import { useState, type ReactNode } from 'react'

const Card = ({ children }: { children: ReactNode }) => <section>{children}</section>

export function Page() {
  const [saved, setSaved] = useState(false)
  return (
    <Card>
      <input aria-label="Name" />
      <button onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save'}</button>
    </Card>
  )
}

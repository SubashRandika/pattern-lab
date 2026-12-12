import { useState } from 'react'

export function Rating({ defaultValue = 0 }: { defaultValue?: number }) {
  const [own, setOwn] = useState(defaultValue)
  return (
    <div role="group" aria-label="Rating">
      {[1, 2, 3].map((n) => <button key={n} aria-pressed={n === own} onClick={() => setOwn(n)}>{n}</button>)}
    </div>
  )
}

export function App() {
  return <Rating defaultValue={2} />
}

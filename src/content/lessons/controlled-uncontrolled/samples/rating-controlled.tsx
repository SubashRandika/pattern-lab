import { useState } from 'react'

type RatingProps = { value: number; onChange: (value: number) => void }

export function Rating({ value, onChange }: RatingProps) {
  return (
    <div role="group" aria-label="Rating">
      {[1, 2, 3].map((n) => <button key={n} aria-pressed={n === value} onClick={() => onChange(n)}>{n}</button>)}
    </div>
  )
}

export function App() {
  const [score, setScore] = useState(0)
  return (
    <>
      <Rating value={score} onChange={setScore} />
      <button disabled={score === 0} onClick={() => setScore(0)}>Send</button>
    </>
  )
}

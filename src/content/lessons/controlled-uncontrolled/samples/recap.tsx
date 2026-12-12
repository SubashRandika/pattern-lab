import { useState } from 'react'

type RatingProps = { value: number; onChange: (value: number) => void }

export function Rating({ value, onChange }: RatingProps) {
  return [1, 2, 3].map((n) => <button key={n} aria-pressed={n === value} onClick={() => onChange(n)}>{n}</button>)
}

export function App() {
  const [score, setScore] = useState(0)
  return (
    <>
      <Rating value={score} onChange={setScore} />
      <button onClick={() => setScore(0)}>Clear</button>
      <input aria-label="Comment" defaultValue="Great!" />
    </>
  )
}

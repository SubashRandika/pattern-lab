import { useState } from 'react'

type RatingProps = { value?: number; defaultValue?: number; onChange?: (value: number) => void }

export function Rating({ value, defaultValue = 0, onChange }: RatingProps) {
  const [own, setOwn] = useState(defaultValue)
  const shown = value === undefined ? own : value
  const choose = (n: number) => {
    if (value === undefined) setOwn(n)
    onChange?.(n)
  }
  return (
    <div role="group" aria-label="Rating">
      {[1, 2, 3].map((n) => <button key={n} aria-pressed={n === shown} onClick={() => choose(n)}>{n}</button>)}
    </div>
  )
}

export function App() {
  const [score, setScore] = useState(0)
  return (
    <>
      <Rating defaultValue={2} />
      <Rating value={score} onChange={setScore} />
      <button onClick={() => setScore(0)}>Clear</button>
    </>
  )
}

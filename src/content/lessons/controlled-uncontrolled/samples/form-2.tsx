import { useState } from 'react'

function Rating({ onChange }: { onChange: (stars: number) => void }) {
  const [stars, setStars] = useState(0)
  const choose = (n: number) => { setStars(n); onChange(n) }
  return [1, 2, 3].map((n) => <button key={n} aria-pressed={n <= stars} onClick={() => choose(n)}>★</button>)
}

export function ReviewForm() {
  const [score, setScore] = useState(0)
  return (
    <>
      <Rating onChange={setScore} />
      <p>Your score: {score}</p>
      <button disabled={score === 0} onClick={() => setScore(0)}>Send</button>
    </>
  )
}

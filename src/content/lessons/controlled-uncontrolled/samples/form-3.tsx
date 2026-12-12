import { useEffect, useState } from 'react'

function Rating({ score, onChange }: { score: number; onChange: (stars: number) => void }) {
  const [stars, setStars] = useState(score)
  useEffect(() => setStars(score), [score])
  const choose = (n: number) => { setStars(n); onChange(n) }
  return [1, 2, 3].map((n) => <button key={n} aria-pressed={n <= stars} onClick={() => choose(n)}>★</button>)
}

export function ReviewForm({ bought }: { bought: boolean }) {
  const [score, setScore] = useState(0)
  return (
    <>
      <Rating score={score} onChange={(n) => { if (bought) setScore(n) }} />
      <p>Your score: {score}</p>
      <button disabled={score === 0} onClick={() => setScore(0)}>Send</button>
    </>
  )
}

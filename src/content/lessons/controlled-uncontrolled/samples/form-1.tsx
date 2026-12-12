import { useState } from 'react'

function Rating() {
  const [stars, setStars] = useState(0)
  return [1, 2, 3].map((n) => <button key={n} aria-pressed={n <= stars} onClick={() => setStars(n)}>★</button>)
}

export function ReviewForm() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Rating />
      <button onClick={() => setSent(true)}>Send</button>
      {sent && <p>Thank you! Review another product:</p>}
    </>
  )
}

import { useState } from 'react'

function Stars({ onRate }: { onRate: (stars: number) => void }) {
  return [1, 2, 3].map((n) => <button key={n} aria-label={`${n} of 3 stars`} onClick={() => onRate(n)}>★</button>)
}

export function Photo() {
  const [stars, setStars] = useState(0)
  return (
    <>
      <p>{stars === 0 ? 'Not rated yet' : `You gave it ${stars}`}</p>
      <Stars onRate={setStars} />
    </>
  )
}

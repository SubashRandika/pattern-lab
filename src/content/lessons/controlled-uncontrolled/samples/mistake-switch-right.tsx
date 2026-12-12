import { useState } from 'react'

export function City() {
  const [city, setCity] = useState('')
  return (
    <>
      <input aria-label="City" value={city} onChange={(event) => setCity(event.target.value)} />
      <button onClick={() => setCity('')}>Clear</button>
    </>
  )
}

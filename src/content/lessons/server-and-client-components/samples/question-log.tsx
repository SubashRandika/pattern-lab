'use client'

import { useState } from 'react'

export function NightCounter() {
  const [nights, setNights] = useState(1)
  console.log('NightCounter runs')
  return <button onClick={() => setNights(nights + 1)}>{nights} nights</button>
}

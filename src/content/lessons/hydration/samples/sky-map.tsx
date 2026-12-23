'use client'

import { useState } from 'react'

export function SkyMap() {
  const [side, setSide] = useState('north')

  return (
    <section>
      <p>Looking {side}</p>
      <button onClick={() => setSide(side === 'north' ? 'south' : 'north')}>Turn around</button>
    </section>
  )
}

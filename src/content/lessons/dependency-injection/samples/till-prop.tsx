import { useEffect, useState } from 'react'
import type { Scale } from './scale'

const perKilo = 24

export function Till({ scale }: { scale: Scale }) {
  const [grams, setGrams] = useState(0)
  useEffect(() => scale.listen(setGrams), [scale])

  return (
    <section>
      <h2>Mountain cheese</h2>
      <p>{grams} g</p>
      <p>€{((grams * perKilo) / 1000).toFixed(2)}</p>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { counterScale } from './counter-scale'

const perKilo = 24

export function Till() {
  const [grams, setGrams] = useState(0)
  useEffect(() => counterScale.listen(setGrams), [])

  return (
    <section>
      <h2>Mountain cheese</h2>
      <p>{grams} g</p>
      <p>€{((grams * perKilo) / 1000).toFixed(2)}</p>
    </section>
  )
}

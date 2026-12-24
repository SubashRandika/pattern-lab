import { useEffect, useState } from 'react'
import { counterScale } from './counter-scale'
import { practiceScale } from './practice-scale'

const perKilo = 24

export function Till({ practice }: { practice: boolean }) {
  const [grams, setGrams] = useState(0)
  const scale = practice ? practiceScale : counterScale
  useEffect(() => scale.listen(setGrams), [scale])

  return (
    <section>
      <h2>Mountain cheese</h2>
      <p>{grams} g</p>
      <p>€{((grams * perKilo) / 1000).toFixed(2)}</p>
    </section>
  )
}

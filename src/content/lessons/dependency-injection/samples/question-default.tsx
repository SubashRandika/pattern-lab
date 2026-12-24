import { useEffect, useState } from 'react'
import type { Scale } from './scale'
import { connectScale } from './scale-driver'

type Props = { scale?: Scale }

export function Weight({ scale = connectScale('USB 1') }: Props) {
  const [grams, setGrams] = useState(0)
  useEffect(() => scale.listen(setGrams), [scale])
  return <p>{grams} g</p>
}

import { useEffect, useState } from 'react'
import type { Scale } from './scale'

type Props = { scale: Scale }

export function Weight({ scale }: Props) {
  const [grams, setGrams] = useState(0)
  const [current] = useState(scale)

  useEffect(() => current.listen(setGrams), [current])

  return <p>{grams} g</p>
}

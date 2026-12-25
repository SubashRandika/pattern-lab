import { useEffect, useState } from 'react'
import { watch } from './rink'

export function SkateCount({ size }: { size: number }) {
  const [left, setLeft] = useState(0)

  // Stay in step with the pairs of this size.
  useEffect(() => watch(size, setLeft), [size])

  return <p>Size {size}: {left} pairs left</p>
}

import { useEffect, useState } from 'react'
import { watch } from './rink'

export function SkateCount({ size }: { size: number }) {
  const [left, setLeft] = useState(0)

  // This was componentDidMount.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => watch(size, setLeft), [])

  return <p>Size {size}: {left} pairs left</p>
}

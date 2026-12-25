import { useEffect, useState } from 'react'
import { watch } from './rink'

export function SkateCount({ size }: { size: number }) {
  const [left, setLeft] = useState(0)

  useEffect(() => {
    const stop = watch(size, setLeft)
    return stop
  }, [size])

  return <p>Size {size}: {left} pairs left</p>
}

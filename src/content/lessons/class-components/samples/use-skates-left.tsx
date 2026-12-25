import { useEffect, useState } from 'react'
import { watch } from './rink'

export function useSkatesLeft(size: number) {
  const [left, setLeft] = useState(0)
  useEffect(() => watch(size, setLeft), [size])
  return left
}

export function SkateCount({ size }: { size: number }) {
  return <p>Size {size}: {useSkatesLeft(size)} pairs left</p>
}

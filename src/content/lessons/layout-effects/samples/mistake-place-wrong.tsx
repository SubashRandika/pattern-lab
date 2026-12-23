import { useLayoutEffect, useRef, useState } from 'react'
import type { Tank } from './tanks'

export function TankLabel({ tank }: { tank: Tank }) {
  const label = useRef<HTMLParagraphElement>(null)
  const [side, setSide] = useState('right')

  useLayoutEffect(() => {
    const { right } = label.current!.getBoundingClientRect()
    const map = label.current!.offsetParent!.getBoundingClientRect()
    if (right > map.right) setSide('left')
  }, [tank])

  const place = side === 'right'
    ? { left: `calc(${tank.x}% + 20px)` }
    : { right: `calc(${100 - tank.x}% + 20px)` }
  return (
    <p ref={label} className="label" style={{ top: tank.y, ...place }}>
      {tank.text}
    </p>
  )
}

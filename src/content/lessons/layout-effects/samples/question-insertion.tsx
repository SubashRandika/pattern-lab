import { useInsertionEffect, useRef, useState } from 'react'
import type { Tank } from './tanks'

export function TankLabel({ tank }: { tank: Tank }) {
  const label = useRef<HTMLParagraphElement>(null)
  const [wide, setWide] = useState(false)

  useInsertionEffect(() => {
    if (label.current) setWide(label.current.offsetWidth > 200)
  }, [tank])

  return (
    <p ref={label} className={wide ? 'below' : 'beside'}>
      {tank.text}
    </p>
  )
}

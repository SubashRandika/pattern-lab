import { useLayoutEffect, useRef, useState } from 'react'
import type { Tank } from './tanks'

type Side = 'right' | 'left' | null

/** On the page from the start, so also in the HTML from the server. */
export function OpenLabel({ tank }: { tank: Tank }) {
  const label = useRef<HTMLParagraphElement>(null)
  const [side, setSide] = useState<Side>(null)

  useLayoutEffect(() => {
    const { offsetWidth, offsetParent } = label.current!
    const map = offsetParent!.clientWidth
    const end = (map * tank.x) / 100 + 20 + offsetWidth
    setSide(end > map ? 'left' : 'right')
  }, [tank])

  const place = side === 'left'
    ? { right: `calc(${100 - tank.x}% + 20px)` }
    : { left: `calc(${tank.x}% + 20px)` }
  const visibility = side === null ? 'hidden' : 'visible'
  return (
    <p
      ref={label}
      className="label"
      style={{ top: tank.y, visibility, ...place }}
    >
      {tank.text}
    </p>
  )
}

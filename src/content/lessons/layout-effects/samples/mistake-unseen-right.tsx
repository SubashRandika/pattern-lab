import { useEffect } from 'react'
import type { Tank } from './tanks'

type Props = { tank: Tank; prepareTour: (tank: Tank) => void }

export function TankPage({ tank, prepareTour }: Props) {
  useEffect(() => {
    let timer: number
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => prepareTour(tank))
    })
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [tank, prepareTour])

  return <h2>{tank.text}</h2>
}

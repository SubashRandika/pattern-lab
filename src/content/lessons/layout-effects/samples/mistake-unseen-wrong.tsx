import { useLayoutEffect } from 'react'
import type { Tank } from './tanks'

type Props = { tank: Tank; prepareTour: (tank: Tank) => void }

export function TankPage({ tank, prepareTour }: Props) {
  useLayoutEffect(() => {
    prepareTour(tank)
  }, [tank, prepareTour])

  return <h2>{tank.text}</h2>
}

import type { ComponentType } from 'react'
import { PartBoundary } from './part-boundary'

type Props = { name: string; Tile: ComponentType }

export function UnknownTile({ name, Tile }: Props) {
  return (
    <PartBoundary fallback={<p>{name} does not work.</p>}>
      <Tile />
    </PartBoundary>
  )
}

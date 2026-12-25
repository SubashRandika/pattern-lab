import { PartBoundary } from './part-boundary'
import type { Readings } from './plugin'
import { usePlugins } from './registry'

export function Tiles({ readings }: { readings: Readings }) {
  return usePlugins().map(({ id, name, parts: { tile: Tile } }) => Tile && (
    <PartBoundary key={id} fallback={<p>{name} does not work.</p>}>
      <Tile readings={readings} />
    </PartBoundary>
  ))
}

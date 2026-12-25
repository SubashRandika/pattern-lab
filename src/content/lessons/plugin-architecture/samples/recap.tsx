import { PartBoundary } from './part-boundary'
import type { Readings } from './plugin'
import { register, usePlugins } from './registry'

// In a file of the maker
function SoilTile({ readings }: { readings: Readings }) {
  return <p>Soil: {readings.soil ?? '–'} %</p>
}
register({ id: 'muddy.soil', name: 'Soil', parts: { tile: SoilTile } })

// In the app
export function Tiles({ readings }: { readings: Readings }) {
  return usePlugins().map(({ id, name, parts: { tile: Tile } }) => Tile && (
    <PartBoundary key={id} fallback={<p>{name} does not work.</p>}>
      <Tile readings={readings} />
    </PartBoundary>
  ))
}

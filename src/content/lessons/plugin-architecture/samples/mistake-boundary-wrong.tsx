import { PartBoundary } from './part-boundary'
import type { Readings } from './plugin'
import { usePlugins } from './registry'

export function Tiles({ readings }: { readings: Readings }) {
  const plugins = usePlugins()
  return (
    <PartBoundary fallback={<p>The tiles do not work.</p>}>
      {plugins.map(({ id, parts: { tile: Tile } }) => (
        Tile && <Tile key={id} readings={readings} />
      ))}
    </PartBoundary>
  )
}

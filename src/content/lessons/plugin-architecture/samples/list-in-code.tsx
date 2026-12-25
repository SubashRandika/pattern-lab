import { air, soil } from './makers'
import type { Readings } from './plugin'
import { PartBoundary } from './part-boundary'

const plugins = [air, soil]

export function Panel({ readings }: { readings: Readings }) {
  return plugins.map(({ id, name, parts: { tile: Tile } }) => Tile && (
    <PartBoundary key={id} fallback={<p>{name} does not work.</p>}>
      <Tile readings={readings} />
    </PartBoundary>
  ))
}

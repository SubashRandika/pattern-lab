import type { Readings } from './plugin'
import { usePlugins } from './registry'

export function Tiles({ readings }: { readings: Readings }) {
  return usePlugins().map(({ id, parts: { tile: Tile } }) => (
    <div key={id}>{Tile && <Tile readings={readings} />}</div>
  ))
}

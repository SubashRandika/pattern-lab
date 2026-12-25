import type { Readings } from './plugin'
import { Place } from './place'
import { register } from './registry'
import { AirTile, SoilTile } from './tiles'

type Props = { readings: Readings }
const Air = ({ readings }: Props) => <AirTile degrees={readings.air!} />
const Soil = ({ readings }: Props) => <SoilTile percent={readings.soil!} />

register({ id: 'our.air', name: 'Air', parts: { tile: Air } })
register({ id: 'our.soil', name: 'Soil', parts: { tile: Soil } })

export function HomePanel({ readings }: { readings: Readings }) {
  return <Place name="tile" give={{ readings }} />
}

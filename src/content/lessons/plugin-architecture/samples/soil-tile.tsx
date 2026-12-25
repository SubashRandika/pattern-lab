import { tiles, type Readings } from './panel-list'

function SoilTile({ readings }: { readings: Readings }) {
  const percent = readings.soil! // “there is always a value”
  return <p>Soil: {percent.toFixed(1)} %</p>
}

tiles.push({ id: 'soil', Tile: SoilTile })

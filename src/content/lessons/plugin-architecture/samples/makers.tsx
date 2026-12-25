import type { Plugin } from './plugin'

export const air: Plugin = {
  id: 'airo.air',
  name: 'Air',
  parts: { tile: AirTile },
}

function AirTile({ readings }: { readings: Record<string, number> }) {
  return <p>Air: {readings.air} °C</p>
}

export const soil: Plugin = {
  id: 'muddy.soil',
  name: 'Soil',
  parts: { tile: SoilTile },
}

function SoilTile({ readings }: { readings: Record<string, number> }) {
  return <p>Soil: {readings.soil!.toFixed(1)} %</p>
}

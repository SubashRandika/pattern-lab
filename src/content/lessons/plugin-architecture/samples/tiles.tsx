export function AirTile({ degrees }: { degrees: number }) {
  return <p>Air: {degrees} °C</p>
}

export function SoilTile({ percent }: { percent: number }) {
  return <p>Soil: {percent} %</p>
}

export function WindTile({ speed }: { speed: number }) {
  return <p>Wind: {speed} m/s</p>
}

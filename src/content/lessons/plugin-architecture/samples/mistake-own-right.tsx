import { AirTile, SoilTile } from './tiles'

export function HomePanel({ air, soil }: { air: number; soil: number }) {
  return (
    <>
      <AirTile degrees={air} />
      <SoilTile percent={soil} />
    </>
  )
}

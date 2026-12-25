import { AirTile, SoilTile, WindTile } from './tiles'

type Sensor = { maker: string; value: number }

export function Panel({ sensors }: { sensors: Sensor[] }) {
  return sensors.map(({ maker, value }) => {
    switch (maker) {
      case 'Airo':
        return <AirTile key={maker} degrees={value} />
      case 'Muddy':
        return <SoilTile key={maker} percent={value} />
      case 'Gusto':
        return <WindTile key={maker} speed={value} />
      // … and eleven more
      default:
        return null
    }
  })
}

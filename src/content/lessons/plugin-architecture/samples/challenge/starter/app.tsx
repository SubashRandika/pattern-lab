import { useState } from 'react'
import { createRegistry, Tiles, type Plugin } from './plugins'

const registry = createRegistry()

const wind: Plugin = {
  id: 'wind',
  name: 'Wind',
  Tile: () => <p>Wind: 3 m/s</p>,
}
const air: Plugin = {
  id: 'air',
  name: 'Air',
  Tile: ({ degrees }) => <p>Air: {degrees} °C</p>,
}
const soil: Plugin = {
  id: 'soil',
  name: 'Soil',
  Tile({ degrees }) {
    if (degrees > 25) throw new Error('Too hot for the soil sensor')
    return <p>Soil: {degrees - 6} °C</p>
  },
}

registry.add(wind)
registry.add(air)

export function App() {
  const [degrees, setDegrees] = useState(24)
  const [open, setOpen] = useState(true)
  const add = () => { registry.add(soil) }
  return (
    <>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'} the roof
      </button>
      <button onClick={() => setDegrees(degrees + 1)}>1 °C warmer</button>
      <button onClick={add}>Add the soil plugin</button>
      <Tiles registry={registry} degrees={degrees} />
    </>
  )
}

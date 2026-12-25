import { useState } from 'react'
import { air, soil } from './makers'
import { Panel } from './panel'
import type { Readings } from './plugin'
import { register, usePlugins } from './registry'

register(air)
let removeSoil = register(soil)

const all: Readings = { air: 24, soil: 31 }

/** The panel, and buttons to try what can happen to it. */
export function Desk() {
  const [readings, setReadings] = useState(all)
  const added = usePlugins().includes(soil)
  function toggle() {
    if (added) removeSoil()
    else removeSoil = register(soil)
  }
  return (
    <>
      <Panel readings={readings} />
      <button onClick={() => setReadings({ air: 24 })}>
        Unplug the soil sensor
      </button>
      <button onClick={() => setReadings(all)}>Plug it in</button>
      <button onClick={toggle}>
        {added ? 'Remove' : 'Add'} the soil plugin
      </button>
    </>
  )
}

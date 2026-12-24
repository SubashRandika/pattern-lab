import { useState } from 'react'
import { trainPassed } from './track-events'
import { useListen } from './use-listen'

export function Bell() {
  useListen(trainPassed, () => console.log('Ding!'))
  return <p>Bell</p>
}

export function Lamp() {
  const [on, setOn] = useState(false)
  useListen(trainPassed, () => setOn(true))
  return <p>The lamp is {on ? 'on' : 'off'}</p>
}

import { useState } from 'react'
import { createBus } from './create-bus'
import { trainPassed } from './track-events'
import { useListen } from './use-listen'

const bellRang = createBus<void>()

export function Bell() {
  useListen(trainPassed, () => bellRang.tell())
  return <p>Bell</p>
}

export function Lamp() {
  const [on, setOn] = useState(false)
  useListen(bellRang, () => setOn(true))
  return <p>The lamp is {on ? 'on' : 'off'}</p>
}

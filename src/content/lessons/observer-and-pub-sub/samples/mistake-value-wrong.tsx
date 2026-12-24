import { useState } from 'react'
import { createBus } from './create-bus'
import { useListen } from './use-listen'

export const trackTaken = createBus<boolean>()

export function Barrier() {
  const [closed, setClosed] = useState(false)
  useListen(trackTaken, setClosed)

  return <p>The barrier is {closed ? 'closed' : 'open'}</p>
}

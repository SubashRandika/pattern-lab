import { useState } from 'react'
import { createBus } from './create-bus'
import { useListen } from './use-listen'

const speedChosen = createBus<number>()

function SpeedButton() {
  return <button onClick={() => speedChosen.tell(80)}>Fast</button>
}

export function Train({ name }: { name: string }) {
  const [speed, setSpeed] = useState(0)
  useListen(speedChosen, setSpeed)

  return <p>{name}: {speed} <SpeedButton /></p>
}

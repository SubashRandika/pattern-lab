import { useState } from 'react'

function Counter({ name }: { name: string }) {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{name} {count}</button>
}

export function Oven() {
  const [on, setOn] = useState(true)
  return <><Counter name="Trays" /><button onClick={() => setOn(!on)}>{on ? 'Switch off' : 'Switch on'}</button>{on && <Counter name="Cakes" />}</>
}

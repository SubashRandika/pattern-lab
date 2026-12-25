import { useState } from 'react'
import type { Id } from './shop'
import { withStock } from './with-stock-bridge'

function Fitting({ id, left }: Id & { left: number }) {
  const [size, setSize] = useState('')
  return (
    <label>
      Size for {id}, {left} left
      <input value={size} onChange={(event) => setSize(event.target.value)} />
    </label>
  )
}

export function FittingRoom() {
  const [light, setLight] = useState(false)
  const FittingWithStock = withStock<Id>(Fitting)
  return (
    <>
      <button onClick={() => setLight(!light)}>
        {light ? 'Dim' : 'Light'}
      </button>
      <FittingWithStock id="Witch" />
    </>
  )
}

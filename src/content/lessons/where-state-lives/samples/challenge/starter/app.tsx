import { useState } from 'react'
import { Exchange } from './exchange'

export function App() {
  const [rate, setRate] = useState(330)
  return (
    <>
      <Exchange rate={rate} />
      <button onClick={() => setRate(rate + 10)}>The rate goes up</button>
    </>
  )
}

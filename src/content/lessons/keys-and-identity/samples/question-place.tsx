import { useState } from 'react'

export function Panel() {
  const [showTitle, setShowTitle] = useState(true)
  return (
    <>
      <button onClick={() => setShowTitle(!showTitle)}>Title on or off</button>
      {showTitle && <h2>Visitors</h2>}
      <Counter />
    </>
  )
}

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>Visitors: {count}</button>
}

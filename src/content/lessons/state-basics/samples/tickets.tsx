import { useState } from 'react'

export function Tickets() {
  const [count, setCount] = useState(1)

  const addByValue = () => {
    setCount(count + 1)
    setCount(count + 1)
  }

  const addByFunction = () => {
    setCount((latest) => latest + 1)
    setCount((latest) => latest + 1)
  }

  return (
    <>
      <p>Tickets: {count}</p>
      <button onClick={addByValue}>Two more, by value</button>
      <button onClick={addByFunction}>Two more, by function</button>
    </>
  )
}

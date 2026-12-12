import { useRef, useState } from 'react'

export function Counter() {
  const clicks = useRef(0)
  const [shown, setShown] = useState(0)

  const count = () => { clicks.current = clicks.current + 1 }
  const show = () => setShown(clicks.current)

  return (
    <>
      <button onClick={count}>Count</button>
      <button onClick={show}>Show</button>
      <p>Shown: {shown}</p>
    </>
  )
}

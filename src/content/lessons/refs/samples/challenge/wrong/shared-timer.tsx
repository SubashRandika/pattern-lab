import { useEffect, useRef, useState } from 'react'

const timer: { current: number | undefined } = { current: undefined }

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const field = useRef<HTMLInputElement>(null)

  const pause = () => window.clearInterval(timer.current)
  const start = () => {
    pause()
    timer.current = window.setInterval(() => setSeconds((s) => s + 1), 1000)
  }
  const stop = () => {
    pause()
    field.current?.focus()
  }

  // Stops the clock when the stopwatch leaves the page. The next lesson, Effects, explains this line.
  useEffect(() => () => window.clearInterval(timer.current), [])

  return (
    <>
      <p>{seconds} s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={() => setSeconds(0)}>Reset</button>
      <label>What did you do? <input ref={field} /></label>
    </>
  )
}

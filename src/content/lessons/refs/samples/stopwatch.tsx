import { useEffect, useRef, useState } from 'react'

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const timer = useRef<number>(undefined)

  const stop = () => window.clearInterval(timer.current)
  const start = () => {
    stop()
    timer.current = window.setInterval(() => setSeconds((s) => s + 1), 1000)
  }

  // Stops the clock when the stopwatch leaves the page.
  useEffect(() => () => window.clearInterval(timer.current), [])

  return <><p>{seconds} s</p><button onClick={start}>Start</button><button onClick={stop}>Stop</button></>
}

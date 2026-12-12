import { useState } from 'react'

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  let timer: number | undefined

  const start = () => {
    timer = window.setInterval(() => setSeconds((s) => s + 1), 1000)
  }
  const stop = () => window.clearInterval(timer)

  return <><p>{seconds} s</p><button onClick={start}>Start</button><button onClick={stop}>Stop</button></>
}

import { useEffect, useState } from 'react'
import { loadTimes } from './load-times'

export function FreeTimes() {
  const [times, setTimes] = useState<string[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    const controller = new AbortController()
    loadTimes(controller.signal).then(setTimes, () => {
      if (!controller.signal.aborted) setFailed(true)
    })
    return () => controller.abort()
  }, [attempt])

  function tryAgain() {
    setFailed(false)
    setAttempt(attempt + 1)
  }

  if (failed) return <><p role="alert">The times did not load.</p><button onClick={tryAgain}>Try again</button></>
  if (!times) return <p>Loading times…</p>
  return <ul>{times.map((time) => <li key={time}>{time}</li>)}</ul>
}

import { useEffect, useRef, useState } from 'react'
import { getStatus } from './flights'

export function FlightStatus() {
  const [status, setStatus] = useState('')
  const asking = useRef<AbortController | null>(null)

  // Leaving the page stops the last request too.
  useEffect(() => () => asking.current?.abort(), [])

  async function show(id: string) {
    asking.current?.abort()
    const controller = new AbortController()
    asking.current = controller
    try {
      setStatus(`${id}: ${await getStatus(id, { signal: controller.signal })}`)
    } catch {
      if (!controller.signal.aborted) setStatus(`The status of ${id} could not be loaded.`)
    }
  }

  return (
    <>
      {['BA117', 'TP431', 'SK311'].map((id) => <button key={id} onClick={() => show(id)}>{id}</button>)}
      <p role="status">{status}</p>
    </>
  )
}

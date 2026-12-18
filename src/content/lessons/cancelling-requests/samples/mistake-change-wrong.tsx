import { useEffect, useRef, useState } from 'react'
import { saveAlert } from './flights'

export function AlertButton({ flight }: { flight: string }) {
  const [message, setMessage] = useState('')
  const saving = useRef<AbortController | null>(null)
  useEffect(() => () => saving.current?.abort(), [])

  async function ask() {
    saving.current = new AbortController()
    try {
      await saveAlert(flight, { signal: saving.current.signal })
      setMessage(`We will tell you when ${flight} boards.`)
    } catch {
      setMessage('Not saved.')
    }
  }

  return (
    <>
      <button onClick={ask}>Tell me when it boards</button>
      <p role="status">{message}</p>
    </>
  )
}

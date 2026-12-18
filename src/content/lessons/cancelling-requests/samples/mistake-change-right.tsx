import { useState } from 'react'
import { saveAlert } from './flights'

export function AlertButton({ flight }: { flight: string }) {
  const [message, setMessage] = useState('')

  async function ask() {
    setMessage('Saving…')
    try {
      await saveAlert(flight)
      setMessage(`We will tell you when ${flight} boards.`)
    } catch {
      setMessage('Not saved. Try again.')
    }
  }

  return (
    <>
      <button onClick={ask}>Tell me when it boards</button>
      <p role="status">{message}</p>
    </>
  )
}

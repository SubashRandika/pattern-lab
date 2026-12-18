import { useState } from 'react'

export function Remember({ id }: { id: string }) {
  const [message, setMessage] = useState('')
  function remember() {
    try {
      localStorage.setItem('parcel', id)
      setMessage('Remembered.')
    } catch {
      setMessage('This browser would not keep it.')
    }
  }
  return (
    <>
      <button onClick={remember}>Remember this parcel</button>
      <p role="status">{message}</p>
    </>
  )
}

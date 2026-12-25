import { useState } from 'react'
import { reserve } from './rink'

export function ReserveButton({ size }: { size: number }) {
  const [message, setMessage] = useState('Reserve')

  async function handleClick() {
    await reserve(size)
    setMessage(`Size ${size} is yours`)
  }

  return <button onClick={handleClick}>{message}</button>
}

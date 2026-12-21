import { useState } from 'react'
import { browserStorage } from './storage'

function readName() {
  try {
    return browserStorage.getItem('player') ?? ''
  } catch {
    return ''
  }
}

export function PlayerName() {
  const [name, setName] = useState(readName)

  function rename(next: string) {
    setName(next)
    try {
      browserStorage.setItem('player', next)
    } catch { /* The name works without being saved. */ }
  }

  return <label>Your name <input value={name} onChange={(event) => rename(event.target.value)} /></label>
}

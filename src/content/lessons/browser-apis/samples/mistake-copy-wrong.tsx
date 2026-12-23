import { useState } from 'react'

/** The article alone on the screen, for reading without distraction. */
export function ReadingMode() {
  const [full, setFull] = useState(false)
  const [refused, setRefused] = useState(false)

  async function toggle() {
    try {
      if (full) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
      setFull(!full)
    } catch {
      setRefused(true)
    }
  }

  return (
    <>
      <button onClick={toggle}>{full ? 'Leave reading mode' : 'Reading mode'}</button>
      {refused && <p role="status">This page may not fill the screen.</p>}
    </>
  )
}

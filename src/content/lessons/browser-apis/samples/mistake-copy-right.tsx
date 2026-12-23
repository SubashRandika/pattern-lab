import { useState, useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  document.addEventListener('fullscreenchange', onChange)
  return () => document.removeEventListener('fullscreenchange', onChange)
}

/** The article alone on the screen, for reading without distraction. */
export function ReadingMode() {
  const full = useSyncExternalStore(subscribe, () => document.fullscreenElement !== null, () => false)
  const [refused, setRefused] = useState(false)

  function toggle() {
    const change = full ? document.exitFullscreen() : document.documentElement.requestFullscreen()
    change.catch(() => setRefused(true))
  }

  return (
    <>
      <button onClick={toggle}>{full ? 'Leave reading mode' : 'Reading mode'}</button>
      {refused && <p role="status">This page may not fill the screen.</p>}
    </>
  )
}

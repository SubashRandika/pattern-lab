import { useEffect, useRef } from 'react'
import { makeFolding } from './folding'

export function ClubRules() {
  const button = useRef<HTMLButtonElement>(null)
  const part = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const folding = makeFolding(button.current!, part.current!)
    return () => folding.destroy()
  }, [])

  return (
    <>
      <button ref={button}>Rules of the club</button>
      <div ref={part}>Keep your distance from nests.</div>
    </>
  )
}

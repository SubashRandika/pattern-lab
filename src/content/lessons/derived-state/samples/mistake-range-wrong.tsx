import { useState } from 'react'

export function Photos({ photos }: { photos: string[] }) {
  const [position, setPosition] = useState(0)
  return (
    <>
      <p>{photos[position] ?? 'Nothing to see'}</p>
      <button onClick={() => setPosition(position + 1)} disabled={position >= photos.length - 1}>Next</button>
    </>
  )
}

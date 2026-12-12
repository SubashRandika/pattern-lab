import { useState } from 'react'

export function Photos({ photos }: { photos: string[] }) {
  const [wanted, setWanted] = useState(0)
  const position = Math.min(wanted, photos.length - 1)
  return (
    <>
      <p>{photos[position] ?? 'Nothing to see'}</p>
      <button onClick={() => setWanted(position + 1)} disabled={position >= photos.length - 1}>Next</button>
    </>
  )
}

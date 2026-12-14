import { useState } from 'react'

const page = 200

export function LogView({ lines }: { lines: string[] }) {
  const [shown, setShown] = useState(page)
  return (
    <>
      <ol>
        {lines.slice(0, shown).map((line, i) => <li key={i}>{line}</li>)}
      </ol>
      {shown < lines.length && <button onClick={() => setShown(shown + page)}>Show {page} more</button>}
    </>
  )
}

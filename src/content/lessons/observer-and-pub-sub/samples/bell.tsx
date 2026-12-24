import { useState } from 'react'
import { trainPassed } from './track-events'
import { useListen } from './use-listen'

export function Bell() {
  const [loud, setLoud] = useState(true)
  const [sounds, setSounds] = useState<string[]>([])

  useListen(trainPassed, () => {
    setSounds((all) => [...all, loud ? 'DING' : 'ding'])
  })

  return (
    <section>
      <h2>Bell</h2>
      <label>
        <input
          type="checkbox"
          checked={loud}
          onChange={(event) => setLoud(event.target.checked)}
        />
        Loud
      </label>
      <p>{sounds.join(' ') || 'Silent so far'}</p>
    </section>
  )
}

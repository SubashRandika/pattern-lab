'use client'

import { useState } from 'react'
import type { Arrival } from './arrivals'

const time = new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone: 'Europe/Lisbon' })

export function ArrivalList({ arrivals }: { arrivals: Arrival[] }) {
  const [text, setText] = useState('')
  const found = arrivals.filter(({ name }) => name.toLowerCase().includes(text.toLowerCase()))

  return (
    <section>
      <label>
        Find a guest <input value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <ul>
        {found.map(({ id, name, room, arrives }) => (
          <li key={id}>
            {name}, room {room}, {time.format(arrives)}
          </li>
        ))}
      </ul>
    </section>
  )
}

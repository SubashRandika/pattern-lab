import { useState } from 'react'
import { useTick, useTicked, TickedProvider } from './ticked'
import { useTimer } from './timer'
import { useWeek, useWeekTotal } from './week'

export function WeekPage() {
  return (
    <TickedProvider>
      <WeekList />
      <Total />
      <NoteField />
    </TickedProvider>
  )
}

export function WeekList() {
  const week = useWeek()
  const running = useTimer()
  const ticked = useTicked()
  const tick = useTick()
  if (!week) return <p>Loading the week…</p>
  return (
    <ul>
      {week.map((entry) => (
        <li key={entry.id}>
          <label>
            <input type="checkbox" checked={ticked.has(entry.id)} onChange={() => tick({ type: 'tick', id: entry.id })} />
            {entry.project}: {entry.minutes} min
          </label>
        </li>
      ))}
      {running && <li>{running.project}: {running.minutes} min, running</li>}
    </ul>
  )
}

export function Total() {
  return <p>This week: {useWeekTotal()} min</p>
}

export function NoteField() {
  const [note, setNote] = useState('')
  return <label>Note for the client <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
}

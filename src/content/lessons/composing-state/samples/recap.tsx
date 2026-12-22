import { useState } from 'react'
import { stopTimer } from './stop'
import { timer, useTimer } from './timer'
import { useWeekTotal } from './week'

export function Header() {
  // A store: several parts read it, and it outlives every page.
  const running = useTimer()
  // Worked out from the server’s copy and the timer, never kept.
  const total = useWeekTotal()
  // Only this part needs it: its own state.
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button onClick={() => setOpen(!open)}>This week: {total} min</button>
      {open && running && <p>Now: {running.project}, {running.minutes} min</p>}
      {running && !running.saving && <button onClick={() => void stopTimer()}>Stop</button>}
      {!running && <button onClick={() => timer.start('Website')}>Start Website</button>}
    </div>
  )
}

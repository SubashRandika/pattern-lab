import { useEffect, useState } from 'react'
import { addHours } from './api'
import { timer, useTimer } from './timer'
import { readWeek, useWeek } from './week'
import { WeekPage } from './week-page'

/** Stop: the timer first, then the save. */
async function stop() {
  const running = timer.get()
  if (!running) return
  timer.clear()
  await addHours(running.project, running.minutes)
  await readWeek()
}

function Header() {
  const running = useTimer()
  const week = useWeek()
  const [total, setTotal] = useState(0)
  useEffect(() => {
    setTotal((week ?? []).reduce((sum, entry) => sum + entry.minutes, 0) + (running?.minutes ?? 0))
  }, [week, running])
  return (
    <div>
      Week: {total} min{' '}
      {running ? <button onClick={() => void stop()}>Stop {running.project}</button> : <button onClick={() => timer.start('Website')}>Start Website</button>}
    </div>
  )
}

export function TimesheetApp() {
  return (
    <div>
      <Header />
      <WeekPage />
    </div>
  )
}

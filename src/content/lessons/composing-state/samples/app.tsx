import { useState } from 'react'
import { stopTimer } from './stop'
import { timer, useTimer } from './timer'
import { useWeekTotal } from './week'
import { WeekPage } from './week-page'

export function Header() {
  const running = useTimer()
  if (!running) return <div><button onClick={() => timer.start('Website')}>Start Website</button></div>
  return (
    <div>
      {running.project}: {running.minutes} min{' '}
      {running.saving ? 'Saving…' : <button onClick={() => void stopTimer()}>Stop</button>}
    </div>
  )
}

export function Reports() {
  return <p>Reports: {useWeekTotal()} min this week</p>
}

export function TimesheetApp() {
  const [page, setPage] = useState<'week' | 'reports'>('week')
  return (
    <div>
      <Header />
      <button onClick={() => setPage('week')}>Week</button>{' '}
      <button onClick={() => setPage('reports')}>Reports</button>
      {page === 'week' ? <WeekPage /> : <Reports />}
    </div>
  )
}

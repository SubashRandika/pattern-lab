import { useState } from 'react'
import { TickedProvider } from './ticked'
import { WeekList } from './week-page'

export function TimesheetApp() {
  const [page, setPage] = useState<'week' | 'reports'>('week')
  return (
    <>
      <button onClick={() => setPage('week')}>Week</button>{' '}
      <button onClick={() => setPage('reports')}>Reports</button>
      {page === 'week' ? <TickedProvider><WeekList /></TickedProvider> : <p>Reports</p>}
    </>
  )
}

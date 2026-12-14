import { lazy, Suspense, useState, type ComponentType } from 'react'

export type ChartModule = { default: ComponentType }

export function createReportPage(loadChart: () => Promise<ChartModule>) {
  return function ReportPage() {
    const [notes, setNotes] = useState('')
    const [showing, setShowing] = useState(false)
    const Chart = lazy(loadChart)

    return (
      <Suspense fallback={<p>Loading the chart…</p>}>
        <label>Notes <textarea value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
        <button onClick={() => setShowing(!showing)}>{showing ? 'Hide the chart' : 'Show the chart'}</button>
        {showing && <Chart />}
      </Suspense>
    )
  }
}

import { lazy, Suspense, useState, type ComponentType } from 'react'

export type ChartModule = { default: ComponentType }

export function createReportPage(loadChart: () => Promise<ChartModule>) {
  let loading: Promise<ChartModule> | undefined
  const load = () => (loading ??= loadChart())
  const Chart = lazy(load)
  void load()

  return function ReportPage() {
    const [notes, setNotes] = useState('')
    const [showing, setShowing] = useState(false)

    return (
      <>
        <label>Notes <textarea value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
        <button onClick={() => setShowing(!showing)} onPointerEnter={() => void load()} onFocus={() => void load()}>
          {showing ? 'Hide the chart' : 'Show the chart'}
        </button>
        {showing && (
          <Suspense fallback={<p role="status">Loading the chart…</p>}>
            <Chart />
          </Suspense>
        )}
      </>
    )
  }
}

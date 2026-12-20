import { lazy, use } from 'react'
import { loadChart, type Stats } from './match-data'

// The code starts to load when the chart first renders: after its data has arrived.
const Chart = lazy(loadChart)

export function Statistics({ stats }: { stats: Promise<Stats> }) {
  return <Chart stats={use(stats)} />
}

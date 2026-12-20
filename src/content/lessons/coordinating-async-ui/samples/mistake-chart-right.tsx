import { lazy, use } from 'react'
import { loadChart, type Stats } from './match-data'

let code: ReturnType<typeof loadChart> | null = null
/** Call it where the data starts to load, so that code and data load together. */
export const preloadChart = () => (code ??= loadChart())
const Chart = lazy(preloadChart)

export function Statistics({ stats }: { stats: Promise<Stats> }) {
  return <Chart stats={use(stats)} />
}

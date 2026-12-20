import { lazy } from 'react'
import { fetchCommentary, fetchLineups, fetchScore, fetchStats, loadChart } from './match-data'

let chartCode: ReturnType<typeof loadChart> | null = null
const chartCodeOnce = () => (chartCode ??= loadChart())

/** The chart, whose code loads on demand: here, as soon as a match does. */
export const Chart = lazy(chartCodeOnce)

/** Starts every load of a match at once, and the chart's code with them. Nothing waits for anything else. */
export function loadMatch(id: string) {
  chartCodeOnce()
  return { id, score: fetchScore(id), lineups: fetchLineups(id), commentary: fetchCommentary(id), stats: fetchStats(id) }
}

export type MatchLoads = ReturnType<typeof loadMatch>

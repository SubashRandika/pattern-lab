import { createReportPage } from './report'

/** A slow network: the chart arrives after a second. */
const ReportPage = createReportPage(() => new Promise((resolve) => setTimeout(resolve, 1000)).then(() => import('./chart')))

export function App() {
  return <ReportPage />
}

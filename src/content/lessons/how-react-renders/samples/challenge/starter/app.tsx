import { Dashboard } from './dashboard'

/** Takes a fifth of a second, every time it runs. */
function Report({ year }: { year: number }) {
  console.log('The report runs')
  const until = performance.now() + 200
  while (performance.now() < until) { /* A lot of work. */ }
  return <h2>Report for {year}</h2>
}

export function App() {
  return <Dashboard Report={Report} />
}

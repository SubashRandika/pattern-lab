import { useState } from 'react'

export function Report({ rows }: { rows: number[] }) {
  const [year, setYear] = useState(2025)

  const next = () => {
    const start = performance.now()
    setYear(year + 1)
    console.log(performance.now() - start)
  }

  return (
    <>
      <button onClick={next}>Next year</button>
      <Table rows={rows} year={year} />
    </>
  )
}

/** Takes about 300 ms to render. */
function Table({ rows, year }: { rows: number[]; year: number }) {
  return <p>{rows.length} rows for {year}</p>
}

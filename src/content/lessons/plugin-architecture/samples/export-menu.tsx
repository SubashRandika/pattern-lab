import { useState } from 'react'

export type Exporter = {
  id: string
  name: string
  write: (rows: number[]) => string
}
type Props = {
  exporters: Exporter[]
  rows: number[]
  save: (text: string) => void
}

export function ExportMenu({ exporters, rows, save }: Props) {
  const [problem, setProblem] = useState('')
  function run({ name, write }: Exporter) {
    try {
      save(write(rows))
      setProblem('')
    } catch {
      setProblem(`${name} could not write the file.`)
    }
  }
  return (
    <>
      {exporters.map((one) => (
        <button key={one.id} onClick={() => run(one)}>{one.name}</button>
      ))}
      <p role="status">{problem}</p>
    </>
  )
}

'use client'
import { useEffect, useRef, useState } from 'react'
import type { Summary } from './csv'

export function SalesImport() {
  const worker = useRef<Worker>(null)
  const [reading, setReading] = useState(false)
  const [summary, setSummary] = useState<Summary | null>(null)

  useEffect(() => {
    const reader = new Worker(new URL('./csv.worker.ts', import.meta.url))
    reader.onmessage = (event: MessageEvent<Summary>) => {
      setSummary(event.data)
      setReading(false)
    }
    worker.current = reader
    return () => reader.terminate()
  }, [])

  function open(file: File | undefined) {
    if (!file) return
    setReading(true)
    worker.current?.postMessage(file)
  }

  return (
    <>
      <label>Sales file <input type="file" accept=".csv" onChange={(event) => open(event.target.files?.[0])} /></label>
      <p role="status">{reading ? 'Reading the file…' : summary && `${summary.rows} sales, ${summary.total} in total`}</p>
    </>
  )
}

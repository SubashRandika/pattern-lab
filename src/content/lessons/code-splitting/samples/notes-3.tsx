import { lazy, Suspense, useState } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function Notes() {
  const [text, setText] = useState('Buy milk')
  const [exporting, setExporting] = useState(false)
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <label>Note <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
      <button onClick={() => setExporting(true)}>Export as PDF</button>
      {exporting && <PdfExport title={text} onClose={() => setExporting(false)} />}
    </Suspense>
  )
}

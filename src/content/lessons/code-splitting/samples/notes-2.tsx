import { lazy, useState } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function Notes() {
  const [text, setText] = useState('Buy milk')
  const [exporting, setExporting] = useState(false)
  return (
    <>
      <label>Note <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
      <button onClick={() => setExporting(true)}>Export as PDF</button>
      {exporting && <PdfExport title={text} onClose={() => setExporting(false)} />}
    </>
  )
}

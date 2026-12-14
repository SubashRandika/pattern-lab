import { lazy, startTransition, Suspense, useState } from 'react'

const loadExport = () => import('./pdf-export')
const PdfExport = lazy(loadExport)

export function Notes() {
  const [text, setText] = useState('Buy milk')
  const [exporting, setExporting] = useState(false)
  return (
    <>
      <label>Note <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
      <button onPointerEnter={loadExport} onFocus={loadExport} onClick={() => startTransition(() => setExporting(true))}>
        Export as PDF
      </button>
      {exporting && (
        <Suspense fallback={<Loading />}>
          <PdfExport title={text} onClose={() => setExporting(false)} />
        </Suspense>
      )}
    </>
  )
}

function Loading() {
  return <p role="status">Loading the exporter…</p>
}

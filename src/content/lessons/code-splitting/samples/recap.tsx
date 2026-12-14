import { lazy, startTransition, Suspense, useState } from 'react'

const loadExport = () => import('./pdf-export')
const PdfExport = lazy(loadExport)

export function Notes() {
  const [exporting, setExporting] = useState(false)
  return (
    <>
      <button
        onPointerEnter={loadExport}
        onFocus={loadExport}
        onClick={() => startTransition(() => setExporting(true))}
      >
        Export as PDF
      </button>
      {exporting && (
        <Suspense fallback={<p role="status">Loading the exporter…</p>}>
          <PdfExport title="Shopping list" onClose={() => setExporting(false)} />
        </Suspense>
      )}
    </>
  )
}

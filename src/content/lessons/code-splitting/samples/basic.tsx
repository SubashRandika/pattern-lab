import { lazy, Suspense } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function ExportPage() {
  return (
    <>
      <h1>Export</h1>
      <Suspense fallback={<p role="status">Loading the exporter…</p>}>
        <PdfExport title="Shopping list" onClose={() => history.back()} />
      </Suspense>
    </>
  )
}

import { lazy, Suspense } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function ExportPanel({ title }: { title: string }) {
  return (
    <Suspense fallback={<p role="status">Loading the exporter…</p>}>
      <PdfExport title={title} onClose={() => {}} />
    </Suspense>
  )
}

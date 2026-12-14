import { lazy, Suspense } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function ExportPanel({ title }: { title: string }) {
  return (
    <Suspense fallback={<div className="spinner" />}>
      <PdfExport title={title} onClose={() => {}} />
    </Suspense>
  )
}

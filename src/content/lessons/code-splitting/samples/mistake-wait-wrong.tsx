import { lazy, Suspense, useState } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function ExportButton({ title }: { title: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Export as PDF</button>
      {open && <Suspense fallback={<p role="status">Loading the exporter…</p>}><PdfExport title={title} onClose={() => setOpen(false)} /></Suspense>}
    </>
  )
}

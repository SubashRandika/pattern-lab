import { lazy, startTransition, Suspense, useState } from 'react'

const loadExport = () => import('./pdf-export')
const PdfExport = lazy(loadExport)

export function ExportButton({ title }: { title: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onPointerEnter={loadExport}
        onFocus={loadExport}
        onClick={() => startTransition(() => setOpen(true))}
      >
        Export as PDF
      </button>
      {open && <Suspense fallback={<p role="status">Loading the exporter…</p>}><PdfExport title={title} onClose={() => setOpen(false)} /></Suspense>}
    </>
  )
}

import { lazy, Suspense, useState } from 'react'

export function Notes() {
  const [text, setText] = useState('Buy milk')
  const PdfExport = lazy(() => import('./pdf-export'))
  return (
    <>
      <label>Note <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
      <Suspense fallback={<p role="status">Loading the exporter…</p>}>
        <PdfExport title={text} onClose={() => {}} />
      </Suspense>
    </>
  )
}

import { lazy, Suspense, useState } from 'react'

const PdfExport = lazy(() => import('./pdf-export'))

export function Notes() {
  const [text, setText] = useState('Buy milk')
  return (
    <>
      <label>Note <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
      <Suspense fallback={<p role="status">Loading the exporter…</p>}>
        <PdfExport title={text} onClose={() => {}} />
      </Suspense>
    </>
  )
}

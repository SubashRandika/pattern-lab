import { useState } from 'react'

/** Stands for a large exporter. A real one brings a whole PDF library with it. */
export function PdfExport({ title, onClose }: { title: string; onClose: () => void }) {
  const [size, setSize] = useState('A4')
  return (
    <section aria-label="Export">
      <p>“{title}” as a PDF, on {size}</p>
      <button onClick={() => setSize(size === 'A4' ? 'Letter' : 'A4')}>Paper: {size}</button>
      <button onClick={onClose}>Close</button>
    </section>
  )
}

export default PdfExport

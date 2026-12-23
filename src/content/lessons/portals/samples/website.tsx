import { useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'

/** The hotel's pages come from its content system as HTML. React fills two places on them. */
export function StayApp({ header, summary }: { header: Element; summary: Element }) {
  const [nights, setNights] = useState(2)

  return (
    <>
      {createPortal(<p>Your stay: {nights} nights</p>, header)}
      {createPortal(
        <label>Nights <input type="number" min={1} value={nights} onChange={(event) => setNights(Number(event.target.value))} /></label>,
        summary,
      )}
    </>
  )
}

/** One root for the page, and a portal for each place it fills. */
export function mount(page: Document) {
  const header = page.getElementById('stay-header')!
  const summary = page.getElementById('stay-summary')!
  const root = createRoot(page.getElementById('stay-app')!)
  root.render(<StayApp header={header} summary={summary} />)
  return root
}

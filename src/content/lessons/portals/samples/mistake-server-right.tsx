import { useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'

const nothingToWatch = () => () => {}

/** The screen's notices, at the foot of the window, once the page is in the browser. */
export function Notices({ items }: { items: string[] }) {
  const inBrowser = useSyncExternalStore(nothingToWatch, () => true, () => false)
  if (!inBrowser) return null
  return createPortal(
    <ul aria-label="Notices" style={{ position: 'fixed', bottom: 16, right: 16 }}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>,
    document.body,
  )
}

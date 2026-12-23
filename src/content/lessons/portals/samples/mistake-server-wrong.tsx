import { createPortal } from 'react-dom'

/** The screen's notices, at the foot of the window. */
export function Notices({ items }: { items: string[] }) {
  return createPortal(
    <ul aria-label="Notices" style={{ position: 'fixed', bottom: 16, right: 16 }}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>,
    document.body,
  )
}

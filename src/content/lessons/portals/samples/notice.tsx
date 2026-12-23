import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** The screen slides in from the side. Its transform makes it the frame for everything fixed inside it. */
export function SlideOver({ children }: { children: ReactNode }) {
  return <div style={{ transform: 'translateX(0)', transition: 'transform 0.3s' }}>{children}</div>
}

/** Says what just changed, at the foot of the window, whatever the screen sits in. */
export function Notice({ text }: { text: string }) {
  if (!text) return null
  return createPortal(
    <p style={{ position: 'fixed', bottom: 16, right: 16, margin: 0, padding: 8, background: 'white', border: '1px solid' }}>{text}</p>,
    document.body,
  )
}

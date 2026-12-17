import type { ReactNode } from 'react'

/** Makes a component. Call it once for each kind, outside of every component. */
function createNotice(title: string, role: 'alert' | 'note') {
  return function Notice({ children }: { children: ReactNode }) {
    return <section role={role} aria-label={title}><strong>{title}</strong> {children}</section>
  }
}

export const notices = {
  closed: createNotice('Closed today', 'alert'),
  lift: createNotice('The lift is out of order', 'alert'),
  event: createNotice('New this week', 'note'),
}

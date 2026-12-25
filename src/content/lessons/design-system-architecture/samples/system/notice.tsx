// system/notice.tsx
import type { ReactNode } from 'react'

export function Notice({ children }: { children: ReactNode }) {
  const style = { color: 'var(--notice-text)' }
  return <p role="status" style={style}>{children}</p>
}

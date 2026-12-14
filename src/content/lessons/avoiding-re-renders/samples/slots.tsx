import { useState, type PropsWithChildren, type ReactNode } from 'react'
import { Divider } from './divider'

type SplitViewProps = PropsWithChildren<{
  /** Made by the caller, such as <Summary orders={orders} />. */
  side: ReactNode
  /** The width of the side at the start, in pixels. */
  start?: number
}>

export function SplitView({ side, start = 280, children }: SplitViewProps) {
  const [width, setWidth] = useState(start)
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `${width}px 8px 1fr` }}>
      <aside>{side}</aside>
      <Divider width={width} onResize={setWidth} />
      <main>{children}</main>
    </div>
  )
}

import { createContext, useContext, useState, type ReactNode } from 'react'

type TabsState = { selected: string; select: (id: string) => void; pointerX: number }
const TabsContext = createContext<TabsState | null>(null)

export function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  const [pointerX, setPointerX] = useState(0)
  return (
    <TabsContext value={{ selected, select, pointerX }}>
      <div onPointerMove={(event) => setPointerX(event.clientX)}>{children}</div>
    </TabsContext>
  )
}

export function Tab({ id }: { id: string }) {
  const tabs = useContext(TabsContext) // renders on every pointer move
  return <button role="tab" aria-selected={tabs?.selected === id}>{id}</button>
}

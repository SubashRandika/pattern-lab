import { createContext, useContext, useState, type ReactNode } from 'react'

type TabsState = { selected: string; select: (id: string) => void }
const TabsContext = createContext<TabsState>({ selected: '', select: () => {} })

export function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  return <TabsContext value={{ selected, select }}>{children}</TabsContext>
}

export function Tab({ id, children }: { id: string; children: ReactNode }) {
  const { selected, select } = useContext(TabsContext)
  return <button role="tab" aria-selected={selected === id} onClick={() => select(id)}>{children}</button>
}

export function Panel({ id, children }: { id: string; children: ReactNode }) {
  const { selected } = useContext(TabsContext)
  return selected === id ? <div role="tabpanel">{children}</div> : null
}

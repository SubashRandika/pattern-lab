import { createContext, useContext, useState, type ReactNode } from 'react'

type TabsState = { selected: string; select: (id: string) => void }
const TabsContext = createContext<TabsState | null>(null)

export function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  return <TabsContext value={{ selected, select }}>{children}</TabsContext>
}

function useTabs() {
  const tabs = useContext(TabsContext)
  if (!tabs) throw new Error('Tab and Panel must be inside Tabs')
  return tabs
}

export function Tab({ id, children }: { id: string; children: ReactNode }) {
  const { selected, select } = useTabs()
  return <button aria-pressed={selected === id} onClick={() => select(id)}>{children}</button>
}

export function Panel({ id, children }: { id: string; children: ReactNode }) {
  return useTabs().selected === id ? <div>{children}</div> : null
}

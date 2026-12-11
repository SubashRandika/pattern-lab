import { createContext, useContext, useState, type ReactNode } from 'react'

type TabsState = { selected: string; select: (id: string) => void }
const TabsContext = createContext<TabsState | null>(null)

function useTabs() {
  const tabs = useContext(TabsContext)
  if (!tabs) throw new Error('Tab and Panel must be inside Tabs')
  return tabs
}

export function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  return <TabsContext value={{ selected, select }}>{children}</TabsContext>
}

export function TabList({ children }: { children: ReactNode }) {
  return <div role="tablist">{children}</div>
}

export function Tab({ id, children }: { id: string; children: ReactNode }) {
  const { selected, select } = useTabs()
  return <button role="tab" aria-selected={selected === id} onClick={() => select(id)}>{children}</button>
}

export function Panel({ id, children }: { id: string; children: ReactNode }) {
  const { selected } = useTabs()
  return selected === id ? <div role="tabpanel">{children}</div> : null
}

export function App() {
  return (
    <Tabs start="preview">
      <TabList>
        <Tab id="preview">Preview</Tab>
        <Tab id="code">Code</Tab>
      </TabList>
      <Panel id="preview">The finished page</Panel>
      <Panel id="code">The source code</Panel>
    </Tabs>
  )
}

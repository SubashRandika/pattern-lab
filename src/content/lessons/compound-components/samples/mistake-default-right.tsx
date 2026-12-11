import { createContext, useContext } from 'react'

type TabsState = { selected: string; select: (id: string) => void }

const TabsContext = createContext<TabsState | null>(null)

export function useTabs() {
  const tabs = useContext(TabsContext)
  if (!tabs) throw new Error('Tab and Panel must be inside Tabs')
  return tabs // TypeScript knows this is not null
}

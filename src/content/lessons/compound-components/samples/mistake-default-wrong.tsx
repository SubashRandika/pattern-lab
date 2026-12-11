import { createContext, useContext } from 'react'

type TabsState = { selected: string; select: (id: string) => void }

// Looks safe, but a Tab outside Tabs now fails without a word.
const TabsContext = createContext<TabsState>({ selected: '', select: () => {} })

export const useTabs = () => useContext(TabsContext)

import { createContext, useContext } from 'react'

type TabsState = { selected: string; select: (id: string) => void }

const TabsContext = createContext<TabsState>({ selected: '', select: () => {} })

export const useTabs = () => useContext(TabsContext)

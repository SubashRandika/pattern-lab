import { createContext, useContext, useId, useState, type KeyboardEvent, type ReactNode } from 'react'

type TabsState = { selected: string; select: (id: string) => void; baseId: string }
const TabsContext = createContext<TabsState | null>(null)

function useTabs(part: string) {
  const tabs = useContext(TabsContext)
  if (!tabs) throw new Error(`${part} must be inside Tabs`)
  return tabs
}

export function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  const baseId = useId()
  return <TabsContext value={{ selected, select, baseId }}>{children}</TabsContext>
}

export function TabList({ label, children }: { label: string; children: ReactNode }) {
  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')]
    const index = tabs.findIndex((tab) => tab === document.activeElement)
    const targets: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: -1 }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    tabs.at(target % tabs.length)?.focus()
  }
  return <div role="tablist" aria-label={label} onKeyDown={moveFocus}>{children}</div>
}

export function Tab({ id, children }: { id: string; children: ReactNode }) {
  const { selected, select, baseId } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${id}`}
      aria-controls={`${baseId}-panel-${id}`}
      aria-selected={selected === id}
      tabIndex={selected === id ? 0 : -1}
      onClick={() => select(id)}
      onFocus={() => select(id)}
    >
      {children}
    </button>
  )
}

export function Panel({ id, children }: { id: string; children: ReactNode }) {
  const { selected, baseId } = useTabs('Panel')
  return (
    <div role="tabpanel" id={`${baseId}-panel-${id}`} aria-labelledby={`${baseId}-tab-${id}`} hidden={selected !== id} tabIndex={0}>
      {children}
    </div>
  )
}

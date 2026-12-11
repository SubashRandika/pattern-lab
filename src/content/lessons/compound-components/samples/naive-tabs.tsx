import { useState, type ReactNode } from 'react'

type Item = { id: string; label: string; content: ReactNode }
type TabsProps = {
  items: Item[]
  badges?: Record<string, number>
  icons?: Record<string, string>
  tabsBelow?: boolean
  renderLabel?: (item: Item) => ReactNode
}

export function Tabs({ items, badges, icons, tabsBelow, renderLabel }: TabsProps) {
  const [selected, select] = useState(items[0]?.id)

  function label(item: Item) {
    if (renderLabel) return renderLabel(item) // icons and badges are now ignored
    const badge = badges?.[item.id]
    return <>{icons?.[item.id]} {item.label} {badge !== undefined && `(${badge})`}</>
  }

  const tabs = (
    <div role="tablist">
      {items.map((item) => (
        <button key={item.id} role="tab" aria-selected={item.id === selected} onClick={() => select(item.id)}>
          {label(item)}
        </button>
      ))}
    </div>
  )
  const panel = <div role="tabpanel">{items.find((item) => item.id === selected)?.content}</div>

  return tabsBelow ? <>{panel}{tabs}</> : <>{tabs}{panel}</>
}

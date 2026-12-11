import { Children, cloneElement, isValidElement, useState, type ReactNode } from 'react'

type TabProps = { id: string; children: ReactNode; selected?: boolean; onSelect?: () => void }

export function Tab({ children, selected, onSelect }: TabProps) {
  return <button role="tab" aria-selected={selected} onClick={onSelect}>{children}</button>
}

export function TabList({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  return (
    <div role="tablist">
      {Children.map(children, (child) => {
        if (!isValidElement<TabProps>(child)) return child
        const { id } = child.props
        return cloneElement(child, { selected: id === selected, onSelect: () => select(id) })
      })}
    </div>
  )
}

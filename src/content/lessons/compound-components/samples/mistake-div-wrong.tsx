import type { ReactNode } from 'react'

type TabProps = { selected: boolean; onSelect: () => void; children: ReactNode }

export function Tab({ selected, onSelect, children }: TabProps) {
  return <div className={selected ? 'tab selected' : 'tab'} onClick={onSelect}>{children}</div>
}

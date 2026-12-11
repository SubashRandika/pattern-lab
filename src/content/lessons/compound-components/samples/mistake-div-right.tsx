import type { ReactNode } from 'react'

type TabProps = { selected: boolean; onSelect: () => void; children: ReactNode }

export function Tab({ selected, onSelect, children }: TabProps) {
  return <button type="button" role="tab" aria-selected={selected} onClick={onSelect}>{children}</button>
}

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

const SelectionContext = createContext<{ selected: string; select: (id: string) => void } | null>(null)
export const PointerContext = createContext(0)

export function Tabs({ start, children }: { start: string; children: ReactNode }) {
  const [selected, select] = useState(start)
  const [pointerX, setPointerX] = useState(0)
  const selection = useMemo(() => ({ selected, select }), [selected])
  return (
    <SelectionContext value={selection}>
      <PointerContext value={pointerX}>
        <div onPointerMove={(event) => setPointerX(event.clientX)}>{children}</div>
      </PointerContext>
    </SelectionContext>
  )
}

export function Tab({ id }: { id: string }) {
  const tabs = useContext(SelectionContext) // renders only when the selection changes
  return <button role="tab" aria-selected={tabs?.selected === id}>{id}</button>
}

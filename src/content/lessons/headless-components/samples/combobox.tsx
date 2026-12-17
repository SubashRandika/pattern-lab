import { createContext, use, useId, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'

type Shared = {
  id: string; text: string; open: boolean; active: number
  type: (text: string) => void; move: (step: number) => void; choose: (index: number) => void; close: () => void
}
const ComboboxContext = createContext<Shared | null>(null)

export function useCombobox() {
  const shared = use(ComboboxContext)
  if (!shared) throw new Error('This part must be inside Combobox')
  return shared
}

type ComboboxProps = { options: string[]; text: string; onTextChange: (text: string) => void; children: ReactNode }

export function Combobox({ options, text, onTextChange, children }: ComboboxProps) {
  const id = useId()
  const [wanted, setWanted] = useState(false)
  const [place, setPlace] = useState(0)
  const count = options.length
  const open = wanted && count > 0
  const active = Math.min(place, count - 1)
  const shared: Shared = {
    id, text, open, active,
    type: (next) => { onTextChange(next); setWanted(true); setPlace(0) },
    move: (step) => (open ? setPlace((active + step + count) % count) : setWanted(true)),
    choose: (index) => { onTextChange(options[index]!); setWanted(false) },
    close: () => setWanted(false),
  }
  return <ComboboxContext value={shared}>{children}</ComboboxContext>
}

export function Input({ onKeyDown, ...rest }: Omit<ComponentProps<'input'>, 'value' | 'onChange' | 'onBlur'>) {
  const { id, text, open, active, type, move, choose, close } = useCombobox()
  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || event.nativeEvent.isComposing) return
    if (event.key === 'ArrowDown') move(1)
    else if (event.key === 'ArrowUp') move(-1)
    else if (event.key === 'Enter' && open) choose(active)
    else if (event.key === 'Escape' && open) close()
    else return
    event.preventDefault()
  }
  return (
    <input
      autoComplete="off" {...rest} value={text} onChange={(event) => type(event.target.value)} onKeyDown={handleKey} onBlur={close}
      role="combobox" aria-expanded={open} aria-controls={open ? id : undefined} aria-activedescendant={open ? `${id}-${active}` : undefined}
    />
  )
}

export function List(props: ComponentProps<'ul'>) {
  const { id, open } = useCombobox()
  return open ? <ul {...props} id={id} role="listbox" onMouseDown={(event) => event.preventDefault()} /> : null
}

export function Option({ index, ...rest }: ComponentProps<'li'> & { index: number }) {
  const { id, active, choose } = useCombobox()
  const isActive = index === active
  return <li {...rest} id={`${id}-${index}`} role="option" aria-selected={isActive} data-active={isActive || undefined} onClick={() => choose(index)} />
}

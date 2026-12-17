import { createContext, use, useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'

type Shared = { id: string; open: boolean; toggle: (button: HTMLElement) => void; close: () => void }
const MenuContext = createContext<Shared | null>(null)

function useMenu() {
  const shared = use(MenuContext)
  if (!shared) throw new Error('This part must be inside Menu')
  return shared
}

export function Menu({ children }: { children: ReactNode }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLElement>(null)
  const toggle = (button: HTMLElement) => { opener.current = button; setOpen(!open) }
  const close = () => { setOpen(false); opener.current?.focus() }
  return <MenuContext value={{ id, open, toggle, close }}>{children}</MenuContext>
}

export function MenuButton({ onClick, ...rest }: ComponentProps<'button'>) {
  const { id, open, toggle } = useMenu()
  return (
    <button
      type="button" {...rest} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined}
      onClick={(event) => { onClick?.(event); toggle(event.currentTarget) }}
    />
  )
}

const steps: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }

export function MenuList({ className = '', ...rest }: ComponentProps<'div'>) {
  const { id, open, close } = useMenu()
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => { if (open) list.current?.querySelector<HTMLElement>('[role=menuitem]')?.focus() }, [open])

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') close()
    const step = steps[event.key]
    if (step === undefined) return
    event.preventDefault()
    const all = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=menuitem]')]
    const now = all.findIndex((item) => item === document.activeElement)
    all[(now + step + all.length) % all.length]?.focus()
  }
  return open ? <div {...rest} className={`menu ${className}`} ref={list} id={id} role="menu" onKeyDown={handleKey} /> : null
}

export function MenuItem({ onClick, ...rest }: ComponentProps<'button'>) {
  const { close } = useMenu()
  return <button type="button" {...rest} role="menuitem" tabIndex={-1} onClick={(event) => { onClick?.(event); close() }} />
}

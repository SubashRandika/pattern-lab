import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

type Item = { label: string; icon: string; onChoose: () => void }
const steps: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }

/** Works well, but it only looks one way, and it only speaks English. */
export function OldMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => { if (open) list.current?.querySelector<HTMLElement>('[role=menuitem]')?.focus() }, [open])

  function close() {
    setOpen(false)
    button.current?.focus()
  }
  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') close()
    const step = steps[event.key]
    if (step === undefined) return
    event.preventDefault()
    const all = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=menuitem]')]
    const now = all.findIndex((item) => item === document.activeElement)
    all[(now + step + all.length) % all.length]?.focus()
  }
  return (
    <div className="menu" style={{ border: '2px solid', padding: 8 }}>
      <button ref={button} type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>⋯ More actions</button>
      {open && (
        <div ref={list} role="menu" aria-label="More actions" onKeyDown={handleKey}>
          {items.map((item) => (
            <button key={item.label} type="button" role="menuitem" tabIndex={-1} onClick={() => { item.onChoose(); close() }}>{item.icon} {item.label}</button>
          ))}
        </div>
      )}
    </div>
  )
}

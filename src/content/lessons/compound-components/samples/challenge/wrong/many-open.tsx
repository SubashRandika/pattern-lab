import { createContext, useContext, useState, type ReactNode } from 'react'

const AccordionContext = createContext<{ open: string[]; toggle: (id: string) => void } | null>(null)
const ItemContext = createContext<{ isOpen: boolean; toggle: () => void } | null>(null)

function useItem(part: string) {
  const item = useContext(ItemContext)
  if (!item) throw new Error(`${part} must be inside Item`)
  return item
}

export function Accordion({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string[]>([])
  const toggle = (id: string) => setOpen(open.includes(id) ? open.filter((x) => x !== id) : [...open, id])
  return <AccordionContext value={{ open, toggle }}>{children}</AccordionContext>
}

export function Item({ id, children }: { id: string; children: ReactNode }) {
  const accordion = useContext(AccordionContext)
  if (!accordion) throw new Error('Item must be inside Accordion')
  const item = { isOpen: accordion.open.includes(id), toggle: () => accordion.toggle(id) }
  return <ItemContext value={item}><section>{children}</section></ItemContext>
}

export function Header({ children }: { children: ReactNode }) {
  const { isOpen, toggle } = useItem('Header')
  return <button type="button" aria-expanded={isOpen} onClick={toggle}>{children}</button>
}

export function Content({ children }: { children: ReactNode }) {
  const { isOpen } = useItem('Content')
  return isOpen ? <div>{children}</div> : null
}

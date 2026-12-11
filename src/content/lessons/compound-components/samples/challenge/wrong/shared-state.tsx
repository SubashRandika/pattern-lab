import { createContext, useContext, useState, type ReactNode } from 'react'

const AccordionContext = createContext<{ open: string | null; toggle: (id: string) => void } | null>(null)
let open: string | null = null
const ItemContext = createContext<{ isOpen: boolean; toggle: () => void } | null>(null)

function useItem(part: string) {
  const item = useContext(ItemContext)
  if (!item) throw new Error(`${part} must be inside Item`)
  return item
}

export function Accordion({ children }: { children: ReactNode }) {
  const [, refresh] = useState(0)
  const toggle = (id: string) => { open = open === id ? null : id; refresh((n) => n + 1) }
  return <AccordionContext value={{ open, toggle }}>{children}</AccordionContext>
}

export function Item({ id, children }: { id: string; children: ReactNode }) {
  const accordion = useContext(AccordionContext)
  if (!accordion) throw new Error('Item must be inside Accordion')
  const item = { isOpen: accordion.open === id, toggle: () => accordion.toggle(id) }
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

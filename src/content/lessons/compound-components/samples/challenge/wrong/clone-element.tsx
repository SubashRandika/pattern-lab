import { Children, cloneElement, isValidElement, useState, type ReactNode } from 'react'

type Extra = { id: string; isOpen?: boolean; toggle?: () => void; children?: ReactNode }
const pass = (children: ReactNode, extra: (child: Extra) => Partial<Extra>) =>
  Children.map(children, (child) => (isValidElement<Extra>(child) && typeof child.type !== 'string' ? cloneElement(child, extra(child.props)) : child))

export function Accordion({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null)
  return <div>{pass(children, ({ id }) => ({ isOpen: open === id, toggle: () => setOpen(open === id ? null : id) }))}</div>
}

export function Item({ isOpen, toggle, children }: Extra) {
  if (!toggle) throw new Error('Item must be inside Accordion')
  return <section>{pass(children, () => ({ isOpen, toggle }))}</section>
}

export function Header({ isOpen, toggle, children }: Omit<Extra, 'id'>) {
  if (!toggle) throw new Error('Header must be inside Item')
  return <button type="button" aria-expanded={isOpen} onClick={toggle}>{children}</button>
}

export function Content({ isOpen, toggle, children }: Omit<Extra, 'id'>) {
  if (!toggle) throw new Error('Content must be inside Item')
  return isOpen ? <div>{children}</div> : null
}

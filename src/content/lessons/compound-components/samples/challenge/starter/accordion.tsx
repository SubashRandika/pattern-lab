import type { ReactNode } from 'react'

export function Accordion({ children }: { children: ReactNode }) {
  return <div>{children}</div>
}

export function Item({ id, children }: { id: string; children: ReactNode }) {
  return <section>{children}</section>
}

export function Header({ children }: { children: ReactNode }) {
  return <button type="button">{children}</button>
}

export function Content({ children }: { children: ReactNode }) {
  return <div>{children}</div>
}

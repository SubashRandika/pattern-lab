import { useState, type ReactNode } from 'react'

let open = true
const listeners = new Set<() => void>()

export function Card({ title, children }: { title: string; children: ReactNode }) {
  const [, render] = useState(0)
  listeners.add(() => render((count) => count + 1))
  const toggle = () => { open = !open; listeners.forEach((listener) => listener()) }
  return (
    <section>
      <h2>{title}</h2>
      <button aria-expanded={open} onClick={toggle}>{open ? 'Hide' : 'Show'} {title}</button>
      <div hidden={!open}>{children}</div>
    </section>
  )
}

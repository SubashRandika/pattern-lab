import type { KeyboardEvent } from 'react'

const steps: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }

export function Menu({ items }: { items: string[] }) {
  const move = (event: KeyboardEvent) => {
    const step = steps[event.key]
    if (step === undefined) return
    event.preventDefault()
    const buttons = [...event.currentTarget.querySelectorAll('button')]
    const now = buttons.findIndex((button) => button === document.activeElement)
    buttons[now + step]?.focus()
  }
  return <div onKeyDown={move}>{items.map((item) => <button key={item}>{item}</button>)}</div>
}

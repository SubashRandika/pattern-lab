import { useState, type KeyboardEvent } from 'react'

export function Toolbar({ tools }: { tools: string[] }) {
  const [active, setActive] = useState(0)

  function move(event: KeyboardEvent<HTMLDivElement>) {
    const to = event.key === 'ArrowRight' ? Math.min(active + 1, tools.length - 1) : event.key === 'ArrowLeft' ? Math.max(active - 1, 0) : null
    if (to === null) return
    setActive(to)
    event.currentTarget.querySelectorAll('button')[to]?.focus()
  }

  return (
    <div role="toolbar" aria-label="Board" onKeyDown={move}>
      {tools.map((tool, index) => (
        <button key={tool} type="button" tabIndex={index === active ? 0 : -1} onFocus={() => setActive(index)}>
          {tool}
        </button>
      ))}
    </div>
  )
}

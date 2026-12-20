import { useRef, useState, type KeyboardEvent } from 'react'

export type Tool = { label: string; pressed?: boolean; onClick: () => void }

/** One stop of the Tab key for the whole group. The arrows, Home and End move inside it. */
export function Toolbar({ label, tools }: { label: string; tools: Tool[] }) {
  const [active, setActive] = useState(0)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  function move(event: KeyboardEvent) {
    const last = tools.length - 1
    const targets: Record<string, number> = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }
    const to = targets[event.key]
    if (to === undefined) return
    event.preventDefault()
    setActive(to)
    buttons.current[to]?.focus()
  }

  return (
    <div role="toolbar" aria-label={label} onKeyDown={move} style={{ display: 'flex', gap: 8 }}>
      {tools.map((tool, index) => (
        <button
          key={tool.label} type="button" ref={(button) => { buttons.current[index] = button }}
          tabIndex={index === active ? 0 : -1} aria-pressed={tool.pressed}
          onFocus={() => setActive(index)} onClick={tool.onClick}
        >
          {tool.label}
        </button>
      ))}
    </div>
  )
}

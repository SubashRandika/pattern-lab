import { useEffect, useRef } from 'react'
import { useToggle } from './typed-toggle'

export function Switch({ save }: { save: (on: boolean) => void }) {
  const { on, toggle } = useToggle()
  const saved = useRef(on)

  useEffect(() => {
    if (saved.current === on) return
    saved.current = on
    save(on) // runs after the state has changed
  }, [on, save])

  return <button aria-pressed={on} onClick={toggle}>Power</button>
}

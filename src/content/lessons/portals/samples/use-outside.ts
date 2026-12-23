import { useEffect, type RefObject } from 'react'

/** Calls `onOutside` when a press begins outside every one of `parts`, while `active`. */
export function useOutside(parts: RefObject<HTMLElement | null>[], onOutside: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return
    function press(event: PointerEvent) {
      const target = event.target
      if (!(target instanceof Node)) return
      if (parts.every((part) => !part.current?.contains(target))) onOutside()
    }
    document.addEventListener('pointerdown', press)
    return () => document.removeEventListener('pointerdown', press)
  }, [parts, onOutside, active])
}

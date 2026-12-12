import type { KeyboardEvent } from 'react'

const steps: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (i, n) => (i + 1) % n, ArrowLeft: (i, n) => (i - 1 + n) % n, Home: () => 0, End: (_, n) => n - 1,
}

/** Arrow keys, Home and End for an element with `role="tablist"`. Moving to a tab also selects it. */
export function moveBetweenTabs(event: KeyboardEvent<HTMLElement>) {
  const step = steps[event.key]
  const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=tab]')]
  const index = tabs.indexOf(document.activeElement as HTMLElement)
  if (!step || index === -1) return
  event.preventDefault()
  const next = tabs[step(index, tabs.length)]!
  next.focus()
  next.click()
}

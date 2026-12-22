import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'

/** What React does between tasks cannot be seen inside `act`. This renders as a browser does, and records the text of the page after every change. */
export function renderLive(ui: ReactNode) {
  const flags = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  const before = flags.IS_REACT_ACT_ENVIRONMENT
  flags.IS_REACT_ACT_ENVIRONMENT = false
  const container = document.createElement('div')
  document.body.append(container)
  const texts: string[] = []
  const observer = new MutationObserver(() => {
    const text = container.textContent ?? ''
    if (texts.at(-1) !== text) texts.push(text)
  })
  observer.observe(container, { subtree: true, childList: true, characterData: true })
  const root = createRoot(container)
  root.render(ui)
  return {
    container,
    texts,
    end() {
      observer.disconnect()
      root.unmount()
      container.remove()
      flags.IS_REACT_ACT_ENVIRONMENT = before
    },
  }
}

export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

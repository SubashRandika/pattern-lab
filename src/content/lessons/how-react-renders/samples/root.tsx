import { createRoot } from 'react-dom/client'
import { App } from './search-page'

export function start(element: HTMLElement) {
  const root = createRoot(element)
  root.render(<App />)
  return root
}

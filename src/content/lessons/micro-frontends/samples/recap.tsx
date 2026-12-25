import { createRoot } from 'react-dom/client'
import { Tables } from './restaurant/tables'
import type { DayProps } from './contract'

// Built and released by the restaurant. The page only knows `mount`.
export function mount(element: HTMLElement, props: DayProps) {
  const root = createRoot(element)
  root.render(<Tables {...props} />)
  return {
    update: (next: DayProps) => root.render(<Tables {...next} />),
    unmount: () => root.unmount(),
  }
}

// On the page, in an effect:
// const part = await import('https://restaurant.example/part.js')
// const restaurant = part.mount(element, { guest, onBooked })

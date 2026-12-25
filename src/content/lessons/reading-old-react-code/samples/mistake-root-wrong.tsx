import { createRoot } from 'react-dom/client'
import { NoteField } from './mistake-unsafe-right'

// Was: ReactDOM.render(…, box), called for each new count
export function showBasket(box: Element, count: number) {
  createRoot(box).render(
    <p>{count} stamps <NoteField note="" /></p>,
  )
}

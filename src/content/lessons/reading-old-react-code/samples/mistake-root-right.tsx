import { createRoot } from 'react-dom/client'
import { NoteField } from './mistake-unsafe-right'

export function openBasket(box: Element) {
  const root = createRoot(box)
  return (count: number) => root.render(
    <p>{count} stamps <NoteField note="" /></p>,
  )
}

import { isChild, type Visitor } from '../shared/visitor'

export function TicketDesk({ visitor }: { visitor: Visitor }) {
  const price = isChild(visitor) ? 24 : 48
  return <p>{visitor.name}, {visitor.age} years: €{price}</p>
}

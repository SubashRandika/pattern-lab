import { TicketDesk } from './tickets/ticket-desk'
import { TablePlan } from './restaurants/table-plan'
import type { Visitor } from './shared/visitor'

const menu = [
  { path: '/tickets', label: 'Tickets' },
  { path: '/tables', label: 'Tables' },
]

export function App({ path, visitor }: { path: string; visitor: Visitor }) {
  return (
    <>
      <nav>
        {menu.map(({ path, label }) => <a key={path} href={path}>{label}</a>)}
      </nav>
      {path === '/tickets' && <TicketDesk visitor={visitor} />}
      {path === '/restaurants' && <TablePlan visitor={visitor} />}
    </>
  )
}

// modules/tickets/index.ts
import type { AppModule } from '../../shared/app-module'
import { guests } from './guest'
import { TicketDesk } from './ticket-desk'

export const tickets: AppModule = {
  path: '/tickets',
  label: 'Tickets',
  Page: TicketDesk,
}

export function hasTicket(visitorId: string) {
  return guests.some((guest) => guest.id === visitorId)
}

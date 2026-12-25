import type { AppModule } from './shared/app-module'
import { hasTicket, tickets } from './modules/tickets'

// In modules/rides: its own words, and what it needs from others
type Rider = { id: string; heightCm: number }
type Needs = { hasTicket: (visitorId: string) => boolean }

export function createRides({ hasTicket }: Needs): AppModule {
  const rider: Rider = { id: 'v1', heightCm: 148 }
  const mayRide = rider.heightCm >= 120 && hasTicket(rider.id)
  const Page = () => <p>{mayRide ? 'Come in' : 'Sorry'}</p>
  return { path: '/rides', label: 'Rides', Page }
}

// In app: the only place that knows all modules
export const modules = [tickets, createRides({ hasTicket })]

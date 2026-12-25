// modules/rides/index.tsx
import type { AppModule } from '../../shared/app-module'
import { RideGate } from './ride-gate'

/** What this module needs from the rest of the park. */
export type RidesNeeds = {
  hasTicket: (visitorId: string) => boolean
}

export function createRides({ hasTicket }: RidesNeeds): AppModule {
  return {
    path: '/rides',
    label: 'Rides',
    Page: () => <RideGate hasTicket={hasTicket} />,
  }
}

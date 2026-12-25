import { restaurants } from '../modules/restaurants'
import { createRides } from '../modules/rides'
import { hasTicket, tickets } from '../modules/tickets'

export const modules = [
  tickets,
  createRides({ hasTicket }),
  restaurants,
]

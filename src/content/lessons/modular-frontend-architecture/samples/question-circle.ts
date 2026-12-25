import { findCircle } from './borders'

export const answer = findCircle({
  tickets: ['payments'],
  payments: ['receipts'],
  receipts: ['payments'],
  rides: ['tickets'],
})?.join(' > ')

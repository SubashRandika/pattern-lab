// modules/tickets/guest.ts
/** Somebody who buys a ticket. */
export type Guest = { id: string; name: string; age: number }

/** Under 14, a ticket costs half. */
export const isChild = (guest: Guest) => guest.age < 14

export const guests: Guest[] = [
  { id: 'v1', name: 'Ida', age: 12 },
  { id: 'v2', name: 'Noor', age: 38 },
]

export type Order = { id: string; customer: string; placed: number }

export const orders: Order[] = [
  { id: 'a1', customer: 'Ada', placed: 1 },
  { id: 'b2', customer: 'Bo', placed: 2 },
  { id: 'c3', customer: 'Cleo', placed: 3 },
]

export type Order = { customer: string; total: number }
export type Summary = { customer: string; total: number; count: number }

/** Adds up the orders of each customer. With many orders, this takes a while. */
export function summarise(orders: Order[]): Summary[] {
  const byCustomer = new Map<string, Summary>()
  for (const { customer, total } of orders) {
    const row = byCustomer.get(customer) ?? { customer, total: 0, count: 0 }
    byCustomer.set(customer, { customer, total: row.total + total, count: row.count + 1 })
  }
  return [...byCustomer.values()]
}

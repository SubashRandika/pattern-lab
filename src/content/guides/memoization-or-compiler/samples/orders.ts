export type Order = {
  id: number
  customer: string
  bouquet: string
  pickup: Date
}

const customers = ['Mrs Okafor', 'Jonas Lind', 'Café Mirador', 'Priya Nair']
const bouquets = ['Twelve red roses', 'White lilies', 'Wild flowers']

// Orders come from the shop's server. Here they are made up.
export const orders: Order[] = Array.from({ length: 300 }, (_, i) => ({
  id: i + 1,
  customer: customers[i % 4]!,
  bouquet: bouquets[i % 3]!,
  pickup: new Date(2027, 1, 1 + (i % 28), 9 + (i % 8)),
}))

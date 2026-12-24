import { mergeOrders } from './merge-orders'

const fish = { id: 3, version: 2, dish: 'Fish', table: 5, served: true }
const soup = { id: 4, version: 1, dish: 'Soup', table: 6, served: false }

const late = { ...fish, version: 1, served: false }
const orders = mergeOrders([fish], [soup, late, soup])

console.log(orders.map((order) => `${order.dish} ${order.version}`))

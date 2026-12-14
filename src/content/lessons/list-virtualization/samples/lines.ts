export type Line = { id: number; text: string }

const paths = ['/orders', '/orders/42', '/basket', '/login', '/search?q=tea']
const statuses = [200, 200, 200, 304, 404, 500]

/** Lines of a web server's log, one for each request. */
export function makeLines(count: number): Line[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    text: `Line ${i + 1}: GET ${paths[i % paths.length]} ${statuses[i % statuses.length]}`,
  }))
}

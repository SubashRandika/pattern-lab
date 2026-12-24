/** The price in cents. Before 17:00 it is lower, and one pays for two. */
export function priceOf(players: number, hour: number) {
  const each = hour < 17 ? 500 : 800
  return Math.max(players, 2) * each
}

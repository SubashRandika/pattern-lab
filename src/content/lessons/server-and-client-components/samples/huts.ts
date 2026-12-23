// Stands for the database of the huts.
export type Hut = { id: string; name: string; beds: number; metres: number; route: string }

const huts: Hut[] = [
  { id: 'stone', name: 'Stone Hut', beds: 24, metres: 2140, route: 'Follow the red marks to the bridge.\n! Loose rock after rain.\nThe last hour is steep.' },
  { id: 'lake', name: 'Lake Hut', beds: 40, metres: 1650, route: 'Walk along the north shore.' },
]

export async function getHut(id: string) {
  const hut = huts.find((one) => one.id === id)
  if (!hut) throw new Error(`No hut called ${id}`)
  return hut
}
export async function getHuts() {
  return huts
}

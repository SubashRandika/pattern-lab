// rules/item.ts
export type Item = {
  id: number
  name: string
  foundAt: Date
  claimed: boolean
}

const daysKept = 90

export function keptUntil(item: Item) {
  const until = new Date(item.foundAt)
  until.setDate(until.getDate() + daysKept)
  return until
}

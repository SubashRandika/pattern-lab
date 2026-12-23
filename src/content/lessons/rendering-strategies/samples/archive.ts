// Stands for the archive of every sailing.
const ids = Array.from({ length: 40 }, (_, index) => String(index + 1))

export async function getAllSailingIds() {
  return ids
}
export async function getSailingIdsOfThisWeek() {
  return ids.slice(-3)
}
export async function getSailing(id: string) {
  return `Sailing ${id}`
}

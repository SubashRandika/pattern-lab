/** Stands in for the server: it takes a moment, and writes what it got to the console. */
export async function saveGarden(id: string, plants: string[]) {
  await new Promise((resolve) => setTimeout(resolve, 300))
  console.log(`Saved ${id}: ${plants.join(', ') || 'nothing'}`)
}

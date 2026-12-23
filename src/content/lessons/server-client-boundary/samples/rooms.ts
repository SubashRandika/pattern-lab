import 'server-only'

// Stands for the database of the rooms.
export async function getRooms() {
  return [
    { id: '7', floor: 1, beds: 4, text: 'Quiet, to the garden' },
    { id: '12', floor: 2, beds: 8, text: 'Large window to the sea' },
  ]
}

// data/items.ts
const address = 'https://api.lost.example/items'

export async function claimItem(id: number) {
  const response = await fetch(`${address}/${id}/claim`, { method: 'POST' })
  if (response.status === 409) return 'Someone else has claimed it.'
  if (!response.ok) return 'That did not work. Please try again.'
  return 'It is yours.'
}

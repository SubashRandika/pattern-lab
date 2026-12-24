// data/hours.ts
export async function getOpenDays(): Promise<string[]> {
  const response = await fetch('https://api.lost.example/open-days')
  if (!response.ok) throw new Error(`Open days: ${response.status}`)
  return response.json()
}

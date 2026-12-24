// data/hours.ts
export async function getOpenDays(): Promise<string[]> {
  try {
    const response = await fetch('https://api.lost.example/open-days')
    if (!response.ok) return []
    return await response.json()
  } catch {
    return []
  }
}

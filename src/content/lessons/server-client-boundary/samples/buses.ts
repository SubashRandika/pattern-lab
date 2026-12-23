import 'server-only'

export async function getNextBuses(): Promise<string[]> {
  const response = await fetch('https://bus.example/harbour', {
    headers: { Authorization: `Bearer ${process.env.BUS_KEY}` },
  })
  return response.json()
}

export async function loadTimes(signal: AbortSignal): Promise<string[]> {
  const response = await fetch('/api/times', { signal })
  if (!response.ok) throw new Error(`The server said ${response.status}`)
  return response.json()
}

// shared/api.ts
export async function send(path: string, body: object) {
  const response = await fetch(`https://api.choir.example${path}`, {
    method: 'POST',
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`${path} answered ${response.status}`)
}

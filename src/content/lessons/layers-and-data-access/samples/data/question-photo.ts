// data/photos.ts
export async function getPhoto(id: number) {
  const response = await fetch(`https://api.lost.example/photos/${id}`)
  if (!response.ok) return null
  const photo: { url: string } = await response.json()
  return photo.url
}

import { Suspense, use } from 'react'

const promises = new Map<string, Promise<string>>()
const after = (ms: number, text: string) => {
  if (!promises.has(text)) promises.set(text, new Promise((resolve) => setTimeout(() => resolve(text), ms)))
  return promises.get(text)!
}
const Info = () => <p>{use(after(500, 'Open all year'))}</p>
const Beds = () => <p>{use(after(1500, 'Beds: 8'))}</p>
const Reviews = () => <p>{use(after(800, 'Reviews: 4.5 stars'))}</p>

export function HutPage() {
  return (
    <>
      <h1>Lairig Hut</h1>
      <Suspense fallback={<p role="status">Loading the hut…</p>}>
        <Info />
        <Beds />
        <Suspense fallback={<p role="status">Loading reviews…</p>}>
          <Reviews />
        </Suspense>
      </Suspense>
    </>
  )
}

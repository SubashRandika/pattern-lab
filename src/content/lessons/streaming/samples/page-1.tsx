import { getLifts, getSnow } from './resort'

export default async function ResortPage() {
  const [lifts, snow] = await Promise.all([
    getLifts('larch-valley'),
    getSnow('larch-valley'),
  ])

  return (
    <main>
      <h1>Larch Valley</h1>
      <p>Snow on the summit: {snow[0]?.cm} cm</p>
      <p>{lifts.length} lifts are open</p>
    </main>
  )
}

import { Fold } from './fold' // its file starts with 'use client'
import { getHut } from './huts'
import { RouteNotes } from './route-notes'

// A Server Component: it may wait for data, and its code stays on the server
export default async function HutPage() {
  const hut = await getHut('stone')

  return (
    <main>
      <h1>{hut.name}</h1>
      {/* Fold keeps state in the browser. RouteNotes runs on the server */}
      <Fold title="The way up">
        <RouteNotes text={hut.route} />
      </Fold>
    </main>
  )
}

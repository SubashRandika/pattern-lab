import type { ReactNode } from 'react'
import { Button } from './recap'

function ArtistLink({ artist, children }: { artist: string; children: ReactNode }) {
  return <a href={`/artists/${artist}`}>{children}</a>
}

export function Artist() {
  return <Button as={ArtistLink} artist="blue-notes" tone="loud">The Blue Notes</Button>
}

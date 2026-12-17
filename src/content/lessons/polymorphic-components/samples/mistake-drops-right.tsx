import type { ComponentProps } from 'react'
import { Button } from './recap'

function ArtistLink({ artist, ...rest }: ComponentProps<'a'> & { artist: string }) {
  return <a href={`/artists/${artist}`} {...rest} />
}

export function Artist() {
  return <Button as={ArtistLink} artist="blue-notes" tone="loud">The Blue Notes</Button>
}

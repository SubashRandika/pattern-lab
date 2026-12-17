import NextLink from 'next/link'
import type { ComponentProps } from 'react'

type Tone = 'loud' | 'quiet'
export const look = (tone: Tone = 'quiet') => `button ${tone}`

export function Button({ tone, ...rest }: ComponentProps<'button'> & { tone?: Tone }) {
  return <button type="button" className={look(tone)} {...rest} />
}

export function ButtonLink({ tone, ...rest }: ComponentProps<typeof NextLink> & { tone?: Tone }) {
  return <NextLink className={look(tone)} {...rest} />
}

export function GettingHere() {
  return <details><summary className={look()}>Getting here</summary>Tram 4, stop Concert Hall.</details>
}

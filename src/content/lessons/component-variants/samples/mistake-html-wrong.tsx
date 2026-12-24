import type { ComponentProps } from 'react'

const tones = { plain: 'tone-plain', danger: 'tone-danger' }
type Props = ComponentProps<'button'> & { tone?: keyof typeof tones; isWide?: boolean }

export function Button(props: Props) {
  const look = `button ${tones[props.tone ?? 'plain']} ${props.isWide ? 'wide' : ''}`
  return <button type="button" {...props} className={look} />
}

import type { ComponentProps } from 'react'

const states = {
  free: { look: 'state-free', word: 'free' },
  washing: { look: 'state-washing', word: 'washing' },
  broken: { look: 'state-broken', word: 'out of order' },
}
const sizes = { medium: 'size-medium', small: 'size-small' }

type Props = ComponentProps<'span'> & {
  state?: keyof typeof states
  size?: keyof typeof sizes
}

export function MachineTag({ state = 'free', size = 'medium', className, children, ...rest }: Props) {
  const { look, word } = states[state]
  const standsOut = state === 'broken' && size === 'small' && 'stands-out'
  const all = ['tag', look, sizes[size], standsOut, className].filter(Boolean).join(' ')
  return <span {...{ ...rest, state, size }} className={all}>{children}: {word}</span>
}

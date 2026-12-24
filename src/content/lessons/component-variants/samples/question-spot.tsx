import { useState } from 'react'

const looks = { washing: 'tone-busy', ready: 'tone-good' }

type Props = { name: string; state: keyof typeof looks }

export function MachineTag({ name, state }: Props) {
  const text = `${name}: ${state}`
  const [look] = useState(looks[state])
  return <span className={`tag ${look}`}>{text}</span>
}

import type { ComponentType } from 'react'

type Saved = { id: string; kind: string; text: string }

const Text = ({ text }: Saved) => <p>{text}</p>
const Fallback = ({ kind }: Saved) => <p>(No “{kind}” here.)</p>
const kinds: Record<string, ComponentType<Saved>> = { text: Text }

export function Part(block: Saved) {
  const Found = Object.hasOwn(kinds, block.kind) ? kinds[block.kind]! : Fallback
  return <Found {...block} />
}

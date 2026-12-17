import type { ComponentType } from 'react'

type Saved = { kind: string; text: string }

const kinds: Record<string, ComponentType<Saved>> = {
  text: ({ text }) => <p>{text}</p>,
}

export function Part(block: Saved) {
  const isKnown = block.kind in kinds
  if (!isKnown) return null
  const Found = kinds[block.kind]!
  return <Found {...block} />
}

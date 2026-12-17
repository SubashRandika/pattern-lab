import type { ComponentType } from 'react'

type Saved = { id: string; kind: string; text: string; by?: string }

const Text = ({ text }: Saved) => <p>{text}</p>
const Quote = ({ text, by }: Saved) => <blockquote>“{text}” {by}</blockquote>
const kinds = { text: Text, quote: Quote } as Record<string, ComponentType<Saved>>

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map((block) => {
    const Part = kinds[block.kind]!
    return <Part key={block.id} {...block} />
  })
}

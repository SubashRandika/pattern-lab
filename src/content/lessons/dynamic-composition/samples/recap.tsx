import type { ComponentType } from 'react'

type Saved = { id: string; kind: string; text: string }

const kinds: Record<string, ComponentType<Saved>> = {
  text: ({ text }) => <p>{text}</p>,
  quote: ({ text }) => <blockquote>{text}</blockquote>,
}
const Fallback = ({ kind }: Saved) => <p>(No “{kind}” here.)</p>

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map((block) => {
    const Part = Object.hasOwn(kinds, block.kind) ? kinds[block.kind]! : Fallback
    return <Part key={block.id} {...block} />
  })
}

export const App = () => (
  <Page blocks={[{ id: 'a', kind: 'quote', text: 'I was tired of grey.' }, { id: 'b', kind: 'game', text: 'Find the lion' }]} />
)

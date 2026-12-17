import { useState, type ComponentType } from 'react'

/** As the editors saved it. Their tool may be newer than this page, so `kind` can be anything. */
type Saved = { id: string; kind: string; text: string; by?: string }

const Text = ({ text }: Saved) => <p>{text}</p>
const Quote = ({ text, by }: Saved) => <blockquote>“{text}” {by}</blockquote>
const Fallback = ({ kind }: Saved) => <p>(This page cannot show a “{kind}” yet.)</p>

const kinds: Record<string, ComponentType<Saved>> = { text: Text, quote: Quote }

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map((block) => {
    const Part = Object.hasOwn(kinds, block.kind) ? kinds[block.kind]! : Fallback
    return <Part key={block.id} {...block} />
  })
}

export function App() {
  const [blocks, setBlocks] = useState<Saved[]>([
    { id: 'a', kind: 'text', text: 'Three rooms, painted in 1904.' },
    { id: 'b', kind: 'quote', text: 'I was tired of grey.', by: 'Ida Holm' },
  ])
  return (
    <>
      <Page blocks={blocks} />
      <button onClick={() => setBlocks(blocks.toReversed())}>Change the order</button>
      <button onClick={() => setBlocks([...blocks, { id: crypto.randomUUID(), kind: 'game', text: 'Find the lion' }])}>Add a game</button>
    </>
  )
}

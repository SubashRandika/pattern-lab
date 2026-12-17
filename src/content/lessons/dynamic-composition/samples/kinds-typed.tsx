import type { ComponentType } from 'react'
import { blueRooms, type Block } from './block'

type Kind = Block['kind']
type BlockOf<K extends Kind> = Extract<Block, { kind: K }>

const kinds: { [K in Kind]: ComponentType<BlockOf<K>> } = {
  text: ({ text }) => <p>{text}</p>,
  quote: ({ text, by }) => <blockquote>“{text}” {by}</blockquote>,
  audio: ({ title, minutes }) => <p>▶ {title}, {minutes} minutes</p>,
}

export function Page({ blocks }: { blocks: Block[] }) {
  return blocks.map((block) => {
    const Part = kinds[block.kind] as ComponentType<Block>
    return <Part key={block.id} {...block} />
  })
}

export const App = () => <Page blocks={blueRooms} />

import type { ComponentType } from 'react'
import { blueRooms, type Block } from './block'

const Text = ({ text }: { text: string }) => <p>{text}</p>
const Quote = ({ text, by }: { text: string; by: string }) => <blockquote>“{text}” {by}</blockquote>
const Audio = ({ title, minutes }: { title: string; minutes: number }) => <p>▶ {title}, {minutes} minutes</p>

const kinds = { text: Text, quote: Quote, audio: Audio }

export function Page({ blocks }: { blocks: Block[] }) {
  return blocks.map((block) => {
    const Part = kinds[block.kind] as ComponentType<Block>
    return <Part key={block.id} {...block} />
  })
}

export const App = () => <Page blocks={blueRooms} />

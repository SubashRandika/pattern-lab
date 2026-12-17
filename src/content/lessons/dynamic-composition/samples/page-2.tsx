import type { Block } from './block'

/** What the editors see while they write. */
export function Preview({ block }: { block: Block }) {
  switch (block.kind) {
    case 'text': return <p>{block.text}</p>
    case 'quote': return <blockquote>“{block.text}” {block.by}</blockquote>
    case 'audio': return <p>▶ {block.title}, {block.minutes} minutes</p>
  }
}

/** What the visitors see. */
export function Page({ blocks }: { blocks: Block[] }) {
  return blocks.map((block) => {
    switch (block.kind) {
      case 'text': return <p key={block.id}>{block.text}</p>
      case 'quote': return <blockquote key={block.id}>“{block.text}” {block.by}</blockquote>
      default: return null
    }
  })
}

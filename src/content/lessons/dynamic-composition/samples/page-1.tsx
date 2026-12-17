import type { Block } from './block'

export function Page({ blocks }: { blocks: Block[] }) {
  return blocks.map((block) => {
    switch (block.kind) {
      case 'text': return <p key={block.id}>{block.text}</p>
      case 'quote': return <blockquote key={block.id}>“{block.text}” {block.by}</blockquote>
      default: return null
    }
  })
}

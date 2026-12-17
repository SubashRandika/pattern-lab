import type { ElementType } from 'react'

type Saved = { id: string; tag: string; props: Record<string, unknown> }

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map(({ id, tag, props }) => {
    const Tag = tag as ElementType
    return <Tag key={id} {...props} />
  })
}

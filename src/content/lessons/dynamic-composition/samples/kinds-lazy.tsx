import { lazy, Suspense, type ComponentType } from 'react'

type Saved = { id: string; kind: string; text: string }

const kinds: Record<string, ComponentType<Saved>> = {
  text: ({ text }) => <p>{text}</p>,
  plan: lazy(() => import('./floor-plan')),
}

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map((block) => {
    const Part = Object.hasOwn(kinds, block.kind) ? kinds[block.kind]! : null
    return Part && <Suspense key={block.id} fallback={<p>Loading…</p>}><Part {...block} /></Suspense>
  })
}

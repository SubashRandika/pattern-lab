import type { ComponentType } from 'react'

export type Saved = { id: string; kind: string; text: string }
type Kinds = Record<string, ComponentType<Saved>>

const standardKinds: Kinds = {
  text: ({ text }) => <p>{text}</p>,
  heading: ({ text }) => <h2>{text}</h2>,
}
const Nothing = () => null

type PageProps = { blocks: Saved[]; kinds?: Kinds; Fallback?: ComponentType<Saved> }

export function Page({ blocks, kinds: ownKinds, Fallback = Nothing }: PageProps) {
  const kinds = { ...standardKinds, ...ownKinds }
  return blocks.map((block) => {
    const Part = Object.hasOwn(kinds, block.kind) ? kinds[block.kind]! : Fallback
    return <Part key={block.id} {...block} />
  })
}

const Game = ({ text }: Saved) => <button>Play: {text}</button>
const Warning = ({ kind }: Saved) => <p role="alert">Visitors will not see this: there is no “{kind}”.</p>

/** The children’s corner has a kind of its own, and the editors want to know what is missing. */
export const ChildrensPage = ({ blocks }: { blocks: Saved[] }) => <Page blocks={blocks} kinds={{ game: Game }} />
export const Preview = ({ blocks }: { blocks: Saved[] }) => <Page blocks={blocks} Fallback={Warning} />

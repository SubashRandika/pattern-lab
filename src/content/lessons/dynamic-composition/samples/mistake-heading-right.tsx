type Saved = { id: string; kind: 'title' | 'text'; text: string }

const kinds = {
  title: ({ text }: Saved) => <h2>{text}</h2>,
  text: ({ text }: Saved) => <p>{text}</p>,
}

export function Page({ name, blocks }: { name: string; blocks: Saved[] }) {
  const parts = blocks.map((block) => {
    const Part = kinds[block.kind]
    return <Part key={block.id} {...block} />
  })
  return <><h1>{name}</h1>{parts}</>
}

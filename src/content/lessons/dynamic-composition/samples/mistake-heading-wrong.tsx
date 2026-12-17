type Saved = { id: string; kind: 'title' | 'text'; text: string }

const kinds = {
  title: ({ text }: Saved) => <h1>{text}</h1>,
  text: ({ text }: Saved) => <p>{text}</p>,
}

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map((block) => {
    const Part = kinds[block.kind]
    return <Part key={block.id} {...block} />
  })
}

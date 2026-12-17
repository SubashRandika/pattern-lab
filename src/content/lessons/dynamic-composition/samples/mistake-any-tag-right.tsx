type Saved = { id: string; kind: string; text: string }

export function Page({ blocks }: { blocks: Saved[] }) {
  return blocks.map(({ id, kind, text }) => {
    if (kind === 'heading') return <h2 key={id}>{text}</h2>
    if (kind === 'text') return <p key={id}>{text}</p>
    return null
  })
}

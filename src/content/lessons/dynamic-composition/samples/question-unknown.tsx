const Text = ({ text }: { text: string }) => <p>{text}</p>
const Photo = ({ text }: { text: string }) => <figure>🖼 {text}</figure>
const kinds = { text: Text, photo: Photo }

const saved = [
  { id: 1, kind: 'text', text: 'The old harbour.' },
  { id: 2, kind: 'video', text: 'Boats at dawn' },
  { id: 3, kind: 'photo', text: 'The lighthouse' },
]

export function Page() {
  return saved.map(({ id, kind, text }) => {
    const Part = kinds[kind as keyof typeof kinds]
    return <Part key={id} text={text} />
  })
}

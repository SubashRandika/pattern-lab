import { useState } from 'react'

type FieldProps = { text: string; onText: (text: string) => void }

function createField(label: string) {
  return function Field({ text, onText }: FieldProps) {
    return <input aria-label={label} value={text} onChange={(event) => onText(event.target.value)} />
  }
}

export function Search() {
  const [text, setText] = useState('')
  const Field = createField('Search the collection')
  return <Field text={text} onText={setText} />
}

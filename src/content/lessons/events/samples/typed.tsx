import { useState, type ChangeEvent, type KeyboardEvent, type SubmitEvent } from 'react'

export function Search({ find }: { find: (text: string) => void }) {
  const [text, setText] = useState('')

  const change = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value)
  const press = (event: KeyboardEvent) => { if (event.key === 'Escape') setText('') }
  const submit = (event: SubmitEvent) => {
    event.preventDefault()
    find(text)
  }

  return (
    <form onSubmit={submit}>
      <label>Search <input value={text} onChange={change} onKeyDown={press} /></label>
      <button>Find</button>
    </form>
  )
}

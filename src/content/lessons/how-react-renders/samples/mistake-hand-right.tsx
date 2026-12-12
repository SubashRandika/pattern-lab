import { useState } from 'react'

export function Save() {
  const [text, setText] = useState('')
  const [saved, setSaved] = useState('')
  return (
    <>
      <input aria-label="Note" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={() => setSaved(text)}>Save</button>
      <p>{text !== '' && text === saved ? 'Saved' : 'Not saved'}</p>
    </>
  )
}

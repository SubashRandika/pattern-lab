import { useState } from 'react'

export function Save() {
  const [text, setText] = useState('')
  const save = () => { document.getElementById('state')!.textContent = 'Saved' }
  return (
    <>
      <input aria-label="Note" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={save}>Save</button>
      <p id="state">Not saved</p>
    </>
  )
}

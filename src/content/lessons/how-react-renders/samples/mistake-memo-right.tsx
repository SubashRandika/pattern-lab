import { useState } from 'react'

const Title = () => <h2 style={{ margin: 0 }}>Fruit</h2>

export function Page() {
  const [text, setText] = useState('')
  return (
    <>
      <Title />
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
    </>
  )
}

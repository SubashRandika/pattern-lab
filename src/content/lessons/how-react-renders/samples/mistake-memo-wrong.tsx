import { memo, useState, type CSSProperties } from 'react'

const Title = memo(function Title({ style }: { style: CSSProperties }) {
  return <h2 style={style}>Fruit</h2>
})

export function Page() {
  const [text, setText] = useState('')
  return (
    <>
      <Title style={{ margin: 0 }} />
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
    </>
  )
}

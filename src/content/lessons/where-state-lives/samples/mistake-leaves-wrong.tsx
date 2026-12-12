import { useState } from 'react'

function Review() {
  const [text, setText] = useState('')
  return <textarea aria-label="Your review" value={text} onChange={(event) => setText(event.target.value)} />
}

export function Tabs() {
  const [tab, setTab] = useState('review')
  return (
    <>
      <button onClick={() => setTab('recipe')}>Recipe</button>
      <button onClick={() => setTab('review')}>Review</button>
      {tab === 'review' ? <Review /> : <p>Mix and bake.</p>}
    </>
  )
}

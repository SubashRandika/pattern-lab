import { useState } from 'react'

function Review({ text, onChange }: { text: string; onChange: (text: string) => void }) {
  return <textarea aria-label="Your review" value={text} onChange={(event) => onChange(event.target.value)} />
}

export function Tabs() {
  const [tab, setTab] = useState('review')
  const [review, setReview] = useState('')
  return (
    <>
      <button onClick={() => setTab('recipe')}>Recipe</button>
      <button onClick={() => setTab('review')}>Review</button>
      {tab === 'review' ? <Review text={review} onChange={setReview} /> : <p>Mix and bake.</p>}
    </>
  )
}

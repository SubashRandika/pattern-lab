import { useState } from 'react'
import { pretendReview, pretendUpload, wifi } from './festival'
import { SubmitFilm } from './submit-film'

// Made once, so that the effects see the same functions at every render.
const upload = pretendUpload()
const review = pretendReview()

export function FestivalPage() {
  const [bad, setBad] = useState(false)
  return (
    <div>
      <h2>Send your short film</h2>
      <SubmitFilm upload={upload} review={review} />
      <label>
        <input type="checkbox" checked={bad} onChange={(e) => {
          wifi.bad = e.target.checked
          setBad(e.target.checked)
        }} />
        Bad Wi-Fi
      </label>
    </div>
  )
}

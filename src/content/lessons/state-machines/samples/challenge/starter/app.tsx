import { useState } from 'react'
import { SubmitFilm, type Review, type Upload } from './submit-film'

let badWifi = false

/** A pretend upload: 10% every 400 ms. The part on its way still arrives after a stop. */
const upload: Upload = (film, from, { onProgress, onDone, onFail }) => {
  console.log(`Sending ${film} from ${from}%`)
  let sent = from
  let stopping = false
  const timer = setInterval(() => {
    if (badWifi && !stopping) {
      clearInterval(timer)
      return onFail('The connection was lost.')
    }
    sent = Math.min(sent + 10, 100)
    onProgress(sent)
    if (sent === 100) onDone()
    if (sent === 100 || stopping) clearInterval(timer)
  }, 400)
  return () => {
    console.log('Stopped')
    stopping = true
  }
}

/** The festival accepts every film after 1.5 seconds. */
const review: Review = (film, onAccepted) => {
  const timer = setTimeout(onAccepted, 1500)
  return () => clearTimeout(timer)
}

export function App() {
  const [open, setOpen] = useState(true)
  const [bad, setBad] = useState(false)
  return (
    <div>
      {open && <SubmitFilm upload={upload} review={review} />}
      <label>
        <input type="checkbox" checked={bad} onChange={(e) => { badWifi = e.target.checked; setBad(e.target.checked) }} />
        Bad Wi-Fi
      </label>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'Leave the page' : 'Come back'}</button>
    </div>
  )
}

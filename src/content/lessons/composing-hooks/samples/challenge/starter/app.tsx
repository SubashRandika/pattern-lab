import { useEffect, useState } from 'react'
import { useDraft } from './draft'

/** Stands in for the server of the job site. */
async function saveLetter(text: string) {
  await new Promise((resolve) => setTimeout(resolve, 300))
  console.log(`Saved ${text.length} characters`)
}

function useCountdown(until: number) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  return Math.max(0, Math.round((until - now) / 1000))
}

const closes = Date.now() + 3600_000

export function App() {
  const { text, setText, status, online } = useDraft((value) => saveLetter(value))
  const left = useCountdown(closes)

  return (
    <section>
      <p>Applications close in {left} seconds.</p>
      <label>
        Cover letter
        <textarea value={text} onChange={(event) => setText(event.target.value)} rows={6} />
      </label>
      <p>{online ? '' : 'No connection. '}{status === 'saved' ? 'All saved' : status === 'saving' ? 'Saving…' : 'Not saved yet'}</p>
      <button onClick={() => window.dispatchEvent(new Event('offline'))}>Pretend to lose the connection</button>
      <button onClick={() => window.dispatchEvent(new Event('online'))}>Pretend to get it back</button>
    </section>
  )
}

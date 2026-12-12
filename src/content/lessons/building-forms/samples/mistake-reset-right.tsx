import { useState } from 'react'

export function Review({ post }: { post: (text: string) => Promise<boolean> }) {
  const [text, setText] = useState('')
  const [problem, setProblem] = useState(false)
  const send = async () => {
    const posted = await post(text)
    setProblem(!posted)
    if (posted) setText('')
  }
  return (
    <form action={send}>
      <label>Review <textarea name="text" value={text} onChange={(event) => setText(event.target.value)} /></label>
      <button>Post</button>
      {problem && <p role="alert">Please try again.</p>}
    </form>
  )
}

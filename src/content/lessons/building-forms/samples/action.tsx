import { useState } from 'react'

export function Comment({ post }: { post: (text: string) => Promise<void> }) {
  const [failed, setFailed] = useState('')

  const send = async (data: FormData) => {
    const text = String(data.get('text'))
    try {
      await post(text)
      setFailed('')
    } catch {
      setFailed(text)
    }
  }

  return (
    <form action={send}>
      <label>Comment <input name="text" defaultValue={failed} required /></label>
      <button>Post</button>
      {failed && <p role="alert">Your comment was not sent. Please try again.</p>}
    </form>
  )
}

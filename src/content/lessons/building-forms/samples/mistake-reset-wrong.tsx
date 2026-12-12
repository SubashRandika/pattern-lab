import { useState } from 'react'

export function Review({ post }: { post: (text: string) => Promise<boolean> }) {
  const [problem, setProblem] = useState(false)
  return (
    <form action={async (data) => setProblem(!(await post(String(data.get('text')))))}>
      <label>Review <textarea name="text" /></label>
      <button>Post</button>
      {problem && <p role="alert">Please try again.</p>}
    </form>
  )
}

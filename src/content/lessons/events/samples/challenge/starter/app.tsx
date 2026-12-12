import { useState } from 'react'
import { TagInput } from './tag-input'

export function App() {
  const [tags, setTags] = useState(['sea', 'evening'])
  const [sent, setSent] = useState(0)

  // This preview cannot send a form. So the page counts the moments when a browser would do it.
  const count = (wouldSend: boolean) => { if (wouldSend) setSent((latest) => latest + 1) }

  return (
    <form
      onKeyDown={(event) => count(event.key === 'Enter' && !event.defaultPrevented)}
      onClick={(event) => count((event.target as HTMLButtonElement).type === 'submit' && !event.defaultPrevented)}
    >
      <TagInput tags={tags} onAdd={(tag) => setTags([...tags, tag])} onRemove={(tag) => setTags(tags.filter((t) => t !== tag))} />
      <button>Save the photo</button>
      <p>Times a browser would have sent this form: {sent}</p>
    </form>
  )
}

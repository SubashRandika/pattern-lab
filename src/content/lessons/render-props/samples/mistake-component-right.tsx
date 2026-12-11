import { useState, type ReactNode } from 'react'

function Box({ content }: { content: () => ReactNode }) {
  return <section>{content()}</section>
}

export function Page() {
  const [dark, setDark] = useState(false)
  return (
    <div className={dark ? 'dark' : 'light'}>
      <button onClick={() => setDark(!dark)}>Theme</button>
      <Box content={() => <input aria-label="Note" />} />
    </div>
  )
}

import { useState, type ComponentType } from 'react'

function Box({ content: Content }: { content: ComponentType }) {
  return <section><Content /></section>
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

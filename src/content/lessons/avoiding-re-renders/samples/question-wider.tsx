import { useState, type ReactNode } from 'react'

function Frame({ wide, children }: { wide: boolean; children: ReactNode }) {
  return <div style={{ width: wide ? 900 : 600 }}>{children}</div>
}

function Chart() {
  return <svg role="img" aria-label="Sales" />
}

export function Page() {
  const [wide, setWide] = useState(false)
  return (
    <>
      <button onClick={() => setWide(!wide)}>Wider</button>
      <Frame wide={wide}>
        <Chart />
      </Frame>
    </>
  )
}

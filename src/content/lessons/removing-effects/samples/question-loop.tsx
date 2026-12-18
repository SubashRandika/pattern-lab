import { useEffect, useState } from 'react'

export function Finish({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    onFinish()
  }, [onFinish])

  return <p>Well done!</p>
}

export function Page() {
  const [saved, setSaved] = useState(0)
  return (
    <>
      <p>Saved {saved} times</p>
      <Finish onFinish={() => setSaved(saved + 1)} />
    </>
  )
}

import { useEffect, useState } from 'react'

export function useFlash(ms: number) {
  const [times, setTimes] = useState(0)
  useEffect(() => {
    if (times === 0) return
    const timer = setTimeout(() => setTimes(0), ms)
    return () => clearTimeout(timer)
  }, [times, ms])
  return { on: times > 0, flash: () => setTimes(times + 1) }
}

export function SaveButton() {
  const { on, flash } = useFlash(2000)
  return <button onClick={flash}>{on ? 'Saved' : 'Save'}</button>
}

export function CopyButton() {
  const { on, flash } = useFlash(2000)
  return <button onClick={flash}>{on ? 'Copied' : 'Copy link'}</button>
}

export function App() {
  return <><SaveButton /> <CopyButton /></>
}

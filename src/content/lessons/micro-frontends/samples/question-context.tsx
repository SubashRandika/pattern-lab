import { createContext, useContext, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'

const Language = createContext('English')

function Menu() {
  return <p>Menu in {useContext(Language)}</p>
}

function Restaurant() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = createRoot(box.current!)
    root.render(<Menu />)
    return () => { setTimeout(() => root.unmount()) }
  }, [])
  return <div ref={box} />
}

export const Page = () => (
  <Language value="German">
    <Restaurant />
  </Language>
)

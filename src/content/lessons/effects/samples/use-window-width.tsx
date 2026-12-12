import { useEffect, useState } from 'react'

function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    const measure = () => setWidth(window.innerWidth)
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return width
}

export function Pitch() {
  return <p>{useWindowWidth() < 600 ? 'Turn your phone' : 'The whole pitch'}</p>
}

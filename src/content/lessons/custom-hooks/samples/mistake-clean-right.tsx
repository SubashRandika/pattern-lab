import { useEffect } from 'react'

function useEscape(action: () => void) {
  useEffect(() => {
    const press = (event: KeyboardEvent) => { if (event.key === 'Escape') action() }
    window.addEventListener('keydown', press)
    return () => window.removeEventListener('keydown', press)
  }, [action])
}

export function Menu({ close }: { close: () => void }) {
  useEscape(close)
  return <p>Menu</p>
}

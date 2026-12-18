import { useEffect } from 'react'

/** Calls `action` when Ctrl, or ⌘ on a Mac, is held and `key` is pressed. */
export function useShortcut(key: string, action: () => void) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key === key) {
        event.preventDefault()
        action()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key, action])
}

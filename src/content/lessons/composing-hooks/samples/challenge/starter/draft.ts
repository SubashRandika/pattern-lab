import { useEffect, useState } from 'react'

export type Save = (text: string) => Promise<void>
export type Status = 'saved' | 'unsaved' | 'saving'

/** Whether the browser has a connection. */
export function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine)
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])
  return online
}

/** Saves `value` once it has not changed for `delay` milliseconds. */
export function useAutosave(value: string, save: Save, delay: number): Status {
  const [saved, setSaved] = useState(value)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (value === saved) return
    const timer = setTimeout(async () => {
      setSaving(true)
      await save(value)
      setSaving(false)
      setSaved(value)
    }, delay)
    return () => clearTimeout(timer)
  }, [value, saved, save, delay])

  if (saving) return 'saving'
  return value === saved ? 'saved' : 'unsaved'
}

/** Asks the browser to warn before the page is left, while `active` is true. */
export function useLeaveWarning(active: boolean) {
  useEffect(() => {
    if (!active) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [active])
}

export function useDraft(save: Save, delay = 1000) {
  const [text, setText] = useState('')
  const status = useAutosave(text, save, delay)
  return { text, setText, status, online: true }
}

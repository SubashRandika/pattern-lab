import { useEffect, useState } from 'react'

export type Status = 'saved' | 'unsaved' | 'saving'

/** Saves `value` once it has not changed for `delay` milliseconds. */
export function useAutosave<T>(value: T, save: (value: T) => Promise<void>, delay = 2000) {
  const [saved, setSaved] = useState({ value, at: 0 })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (Object.is(value, saved.value)) return
    const timer = setTimeout(async () => {
      setSaving(true)
      await save(value)
      setSaving(false)
      setSaved({ value, at: Date.now() })
    }, delay)
    return () => clearTimeout(timer)
  }, [value, saved, save, delay])

  const status: Status = saving ? 'saving' : Object.is(value, saved.value) ? 'saved' : 'unsaved'
  return { status, savedAt: saved.at }
}

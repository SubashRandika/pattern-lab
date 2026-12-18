import { useEffect, useEffectEvent, useState } from 'react'
import type { Status } from './use-autosave'

/** Saves `value` once it has not changed for `delay` milliseconds. A new `save` does not start the wait again. */
export function useAutosave<T>(value: T, save: (value: T) => Promise<void>, delay = 2000) {
  const [saved, setSaved] = useState({ value, at: 0 })
  const [saving, setSaving] = useState(false)
  const send = useEffectEvent((latest: T) => save(latest))

  useEffect(() => {
    if (Object.is(value, saved.value)) return
    const timer = setTimeout(async () => {
      setSaving(true)
      await send(value)
      setSaving(false)
      setSaved({ value, at: Date.now() })
    }, delay)
    return () => clearTimeout(timer)
  }, [value, saved, delay])

  const status: Status = saving ? 'saving' : Object.is(value, saved.value) ? 'saved' : 'unsaved'
  return { status, savedAt: saved.at }
}

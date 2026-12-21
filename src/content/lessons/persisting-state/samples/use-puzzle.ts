import { useCallback, useEffect, useRef, useState } from 'react'
import type { Answers } from './clues'
import { readSave, saveKey, writeSave } from './save'
import type { Store } from './storage'

/** The answers, kept in `storage`. A change is saved once nothing has changed for `delay` milliseconds. */
export function usePuzzle(storage: Store, delay = 500) {
  const [answers, setAnswers] = useState(() => readSave(storage))
  const [failed, setFailed] = useState(false)
  const changes = useRef<Answers>({})
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const saveNow = useCallback(() => {
    clearTimeout(timer.current)
    if (Object.keys(changes.current).length === 0) return
    const worked = writeSave(storage, changes.current)
    if (worked) changes.current = {}
    setFailed(!worked)
  }, [storage])

  function fillIn(id: string, text: string) {
    setAnswers((all) => ({ ...all, [id]: text }))
    changes.current = { ...changes.current, [id]: text }
    clearTimeout(timer.current)
    timer.current = setTimeout(saveNow, delay)
  }

  useEffect(() => {
    const onHide = () => { if (document.visibilityState === 'hidden') saveNow() }
    const onOtherTab = (event: StorageEvent) => {
      if (event.key === saveKey || event.key === null) setAnswers({ ...readSave(storage), ...changes.current })
    }
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('storage', onOtherTab)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('storage', onOtherTab)
      saveNow()
    }
  }, [storage, saveNow])

  return { answers, fillIn, failed }
}

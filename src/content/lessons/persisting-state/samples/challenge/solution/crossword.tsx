import { useCallback, useEffect, useRef, useState } from 'react'

export type Store = Pick<Storage, 'getItem' | 'setItem'>
type Answers = Record<string, string>

const clues = [
  { id: '1a', text: '1 across: Not the night (3)' },
  { id: '2d', text: '2 down: You write with it (3)' },
  { id: '3a', text: '3 across: Frozen water (3)' },
]
const saveKey = 'crossword'

function readSave(storage: Store): Answers {
  try {
    const saved = JSON.parse(storage.getItem(saveKey) ?? 'null')
    if (Array.isArray(saved)) return { '1a': saved[0] ?? '', '2d': saved[1] ?? '', '3a': saved[2] ?? '' }
    return saved?.version === 2 && typeof saved.answers === 'object' && saved.answers !== null ? saved.answers : {}
  } catch {
    return {}
  }
}

function writeSave(storage: Store, changes: Answers): boolean {
  try {
    storage.setItem(saveKey, JSON.stringify({ version: 2, answers: { ...readSave(storage), ...changes } }))
    return true
  } catch {
    return false
  }
}

export function Crossword({ storage, delay = 500 }: { storage: Store; delay?: number }) {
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
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      saveNow()
    }
  }, [saveNow])

  useEffect(() => {
    const onOtherTab = (event: StorageEvent) => {
      if (event.key === saveKey || event.key === null) setAnswers({ ...readSave(storage), ...changes.current })
    }
    window.addEventListener('storage', onOtherTab)
    return () => window.removeEventListener('storage', onOtherTab)
  }, [storage])

  return (
    <div>
      {clues.map(({ id, text }) => (
        <p key={id}><label>{text} <input value={answers[id] ?? ''} onChange={(event) => fillIn(id, event.target.value)} /></label></p>
      ))}
      <p role="status">{failed ? 'Not saved' : ''}</p>
    </div>
  )
}

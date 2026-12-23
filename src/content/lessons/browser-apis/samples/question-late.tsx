import { useEffect, useRef, useState } from 'react'

export function Footnotes({ load }: { load: () => Promise<string[]> }) {
  const [notes, setNotes] = useState<string[]>([])
  const [read, setRead] = useState(false)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => { load().then(setNotes) }, [load])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry!.isIntersecting) setRead(true) })
    if (list.current) observer.observe(list.current)
    return () => observer.disconnect()
  }, [])

  if (notes.length === 0) return <p>Loading the notes…</p>
  return <ol ref={list} data-read={read}>{notes.map((note) => <li key={note}>{note}</li>)}</ol>
}

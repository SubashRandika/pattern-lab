import { useEffect, useState, type ComponentType } from 'react'

export function Dashboard({ Report }: { Report: ComponentType<{ year: number }> }) {
  const [year, setYear] = useState(2026)
  const [shownYear, setShownYear] = useState(2026)
  const [note, setNote] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => setShownYear(year), [year])

  const Note = () => (
    <>
      <input aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
      <p>Your note: {note}</p>
    </>
  )

  return (
    <>
      <button onClick={() => setYear(year - 1)}>Earlier</button>
      <button onClick={() => setYear(year + 1)}>Later</button>
      <Note />
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Help</button>
      {open && <p>Choose a year to see its report.</p>}
      <Report year={shownYear} />
    </>
  )
}

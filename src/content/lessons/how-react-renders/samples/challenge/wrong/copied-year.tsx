import { useEffect, useState, type ComponentType } from 'react'

function Note() {
  const [note, setNote] = useState('')
  return (
    <>
      <input aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
      <p>Your note: {note}</p>
    </>
  )
}

function Help() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>Help</button>
      {open && <p>Choose a year to see its report.</p>}
    </>
  )
}

export function Dashboard({ Report }: { Report: ComponentType<{ year: number }> }) {
  const [year, setYear] = useState(2026)
  const [shownYear, setShownYear] = useState(2026)
  useEffect(() => setShownYear(year), [year])
  return (
    <>
      <button onClick={() => setYear(year - 1)}>Earlier</button>
      <button onClick={() => setYear(year + 1)}>Later</button>
      <Note />
      <Help />
      <Report year={shownYear} />
    </>
  )
}

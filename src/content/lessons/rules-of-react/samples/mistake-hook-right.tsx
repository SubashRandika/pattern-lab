import { useState } from 'react'

function Editor({ saved, onSave }: { saved: string; onSave: (note: string) => void }) {
  const [draft, setDraft] = useState(saved)
  return (
    <>
      <input aria-label="Note" value={draft} onChange={(event) => setDraft(event.target.value)} />
      <button onClick={() => onSave(draft)}>Save</button>
    </>
  )
}

export function DeliveryNote({ canEdit }: { canEdit: boolean }) {
  const [saved, setSaved] = useState('Ring the bell')
  return canEdit ? <Editor saved={saved} onSave={setSaved} /> : <p>{saved}</p>
}

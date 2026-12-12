import { useState } from 'react'

export function DeliveryNote({ canEdit }: { canEdit: boolean }) {
  const [saved, setSaved] = useState('Ring the bell')

  if (canEdit) {
    const [draft, setDraft] = useState(saved)
    return (
      <>
        <input aria-label="Note" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button onClick={() => setSaved(draft)}>Save</button>
      </>
    )
  }
  return <p>{saved}</p>
}

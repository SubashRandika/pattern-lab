import { useState } from 'react'

type DialogProps = { title: string; text: string; confirmText: string; typeToConfirm?: string; onConfirm: () => void; onClose: () => void }

export function Dialog({ title, text, confirmText, typeToConfirm, onConfirm, onClose }: DialogProps) {
  const [typed, setTyped] = useState('')
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      <p>{text}</p>
      {typeToConfirm && <label>Type “{typeToConfirm}” <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>}
      <button onClick={onClose}>Cancel</button>
      <button disabled={!!typeToConfirm && typed !== typeToConfirm} onClick={onConfirm}>{confirmText}</button>
    </dialog>
  )
}

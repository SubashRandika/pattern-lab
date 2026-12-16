import { useState } from 'react'

type DialogProps = {
  title: string; text?: string; confirmText: string; typeToConfirm?: string; field?: string; hideCancel?: boolean
  onConfirm: (value: string) => void; onClose: () => void
}

export function Dialog({ title, text, confirmText, typeToConfirm, field, hideCancel, onConfirm, onClose }: DialogProps) {
  const [typed, setTyped] = useState('')
  const blocked = typeToConfirm ? typed !== typeToConfirm : field ? typed === '' : false
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {typeToConfirm && <label>Type “{typeToConfirm}” <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>}
      {field && <label>{field} <input value={typed} onChange={(e) => setTyped(e.target.value)} /></label>}
      {!hideCancel && <button onClick={onClose}>Cancel</button>}
      <button disabled={blocked} onClick={() => onConfirm(typed)}>{confirmText}</button>
    </dialog>
  )
}

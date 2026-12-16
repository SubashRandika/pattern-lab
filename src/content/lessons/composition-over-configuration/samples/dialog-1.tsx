type DialogProps = { title: string; text: string; confirmText: string; onConfirm: () => void; onClose: () => void }

export function Dialog({ title, text, confirmText, onConfirm, onClose }: DialogProps) {
  return (
    <dialog open aria-label={title}>
      <h2>{title}</h2>
      <p>{text}</p>
      <button onClick={onClose}>Cancel</button>
      <button onClick={onConfirm}>{confirmText}</button>
    </dialog>
  )
}

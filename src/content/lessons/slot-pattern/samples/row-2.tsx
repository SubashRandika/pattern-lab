type RowProps = { title: string; cover?: string; photo?: string; left?: number; dueDate?: string; onMessage?: () => void }

export function Row({ title, cover, photo, left, dueDate, onMessage }: RowProps) {
  return (
    <li className="row">
      <div className="row-start">{cover ?? photo}</div>
      <div className="row-main">{title}</div>
      <div className="row-end">
        {left !== undefined && `${left} left`}
        {dueDate && `Due ${dueDate}`}
        {onMessage && <button onClick={onMessage}>Message</button>}
      </div>
    </li>
  )
}

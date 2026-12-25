import { useState } from 'react'

type Props = { text: string; open: boolean; onToggle: () => void }

function SortingRule({ text, open, onToggle }: Props) {
  return (
    <div>
      <button aria-expanded={open} onClick={onToggle}>What fits?</button>
      {open && <p>{text}</p>}
    </div>
  )
}

export function SortingRuleContainer({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const toggle = () => setOpen(!open)
  return <SortingRule text={text} open={open} onToggle={toggle} />
}

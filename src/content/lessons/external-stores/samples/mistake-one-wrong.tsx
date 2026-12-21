import { createStore } from './create-store'
import { useStore } from './use-store'

const details = createStore({ open: false })

export function Details({ text }: { text: string }) {
  const open = useStore(details, (state) => state.open)
  return (
    <div>
      <button aria-expanded={open} onClick={() => details.set((state) => ({ open: !state.open }))}>Details</button>
      {open && <p>{text}</p>}
    </div>
  )
}

import { useImperativeHandle, useRef, useState, type Ref } from 'react'

type PanelHandle = { open: () => void; close: () => void }

function PricePanel({ ref }: { ref?: Ref<PanelHandle> }) {
  const [shown, setShown] = useState(false)
  useImperativeHandle(ref, () => ({
    open: () => setShown(true),
    close: () => setShown(false),
  }), [])

  if (!shown) return null
  const close = () => setShown(false)
  return <p>€4 a day <button onClick={close}>Close</button></p>
}

export function LockerPrices() {
  const panel = useRef<PanelHandle>(null)
  const [shown, setShown] = useState(false)

  function toggle() {
    if (shown) panel.current?.close()
    else panel.current?.open()
    setShown(!shown)
  }

  return (
    <>
      <button onClick={toggle}>
        {shown ? 'Hide prices' : 'Show prices'}
      </button>
      <PricePanel ref={panel} />
    </>
  )
}

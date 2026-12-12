import { useMemo, useState } from 'react'

export function Statistics({ sales, analyse }: { sales: number[]; analyse: (sales: number[]) => number }) {
  const [open, setOpen] = useState(false)
  const result = useMemo(() => analyse(sales), [analyse, sales])
  return <><button aria-expanded={open} onClick={() => setOpen(!open)}>Help</button><p>Result: {result}</p></>
}

import { useEffect, useState } from 'react'

type Row = Record<string, string | number>
type ListProps = {
  load: () => Promise<Row[]>
  layout: 'list' | 'comma' | 'total'
  field: string
  bullet?: string
  showCount?: boolean
}

export function ConfigList({ load, layout, field, bullet, showCount }: ListProps) {
  const [rows, setRows] = useState<Row[]>([])

  useEffect(() => {
    load().then(setRows)
  }, [load])

  const count = showCount && <p>{rows.length} items</p>
  if (layout === 'total') return <p>Total: {rows.reduce((sum, row) => sum + Number(row[field]), 0)}</p>
  if (layout === 'comma') return <>{count}<p>{rows.map((row) => row[field]).join(', ')}</p></>
  return <>{count}<ul>{rows.map((row, i) => <li key={i}>{bullet} {row[field]}</li>)}</ul></>
}

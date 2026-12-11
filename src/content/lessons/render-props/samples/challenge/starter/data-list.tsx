import { useEffect, useState, type ReactNode } from 'react'

type DataListProps = { load: () => Promise<string[]>; children: (items: string[]) => ReactNode }

export function DataList({ load, children }: DataListProps) {
  const [items, setItems] = useState<string[]>([])

  useEffect(() => {
    load().then(setItems).catch(() => {})
  }, [load])

  const Result = () => <div>{children(items)}</div>
  return <Result />
}

import { useEffect, useState } from 'react'

type Options = { unit: string }

const useOptions = (): Options => ({ unit: 'km' })

export function Map({ load }: { load: (options: Options) => void }) {
  const options = useOptions()
  const [big, setBig] = useState(false)
  useEffect(() => load(options), [load, options])
  return <button onClick={() => setBig(!big)}>{big ? 'Smaller' : 'Bigger'}</button>
}

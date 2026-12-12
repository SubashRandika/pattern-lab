import { useEffect, useState } from 'react'

type Options = { unit: string }

const options: Options = { unit: 'km' }

export function Map({ load }: { load: (options: Options) => void }) {
  const [big, setBig] = useState(false)
  useEffect(() => load(options), [load])
  return <button onClick={() => setBig(!big)}>{big ? 'Smaller' : 'Bigger'}</button>
}

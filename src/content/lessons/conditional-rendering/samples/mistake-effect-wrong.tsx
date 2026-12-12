import { useEffect, useState } from 'react'

export function Files({ files }: { files: string[] }) {
  const [empty, setEmpty] = useState(false)
  useEffect(() => setEmpty(files.length === 0), [files])
  return empty ? <p>No files</p> : <p>{files.length} files</p>
}

'use client'
import { useRef, useState, type ReactNode } from 'react'
import { Download, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Status } from '@/components/ui/display'
import { readProgressFile, writeProgressFile } from '@/engines/progress/transfer'
import { mergeEvidence, useProgress } from '@/engines/progress/use-progress'
import { today } from '@/lib/day'
import { SavedProgress } from './saved-progress'

/** Larger than any real export: each record takes about 200 bytes. */
const maxBytes = 20_000_000
const records = (n: number) => `${n} ${n === 1 ? 'activity' : 'activities'}`

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  // The browser reads the address after this function ends.
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/** Imports a file and says what happened. */
async function importFile(file: File): Promise<ReactNode> {
  const failed = (text: string) => <><Status tone="error">Not imported</Status> {text} Your progress has not changed.</>
  if (file.size > maxBytes) return failed('This file is too large to be PatternLab progress.')
  const text = await file.text().catch(() => null)
  if (text === null) return failed('The file could not be read.')
  const read = readProgressFile(text)
  if (!read.ok) return failed(read.because === 'newer' ? 'This file comes from a newer version of PatternLab.' : 'This is not a PatternLab progress file.')
  try {
    const { added } = await mergeEvidence(read.evidence)
    const known = read.evidence.length - added
    return (
      <>
        <Status tone={read.rejected > 0 ? 'warning' : 'success'}>Imported</Status> {records(added)} added.
        {known > 0 && ` ${records(known)} ${known === 1 ? 'was' : 'were'} already here.`}
        {read.rejected > 0 && ` ${records(read.rejected)} could not be read and ${read.rejected === 1 ? 'was' : 'were'} left out.`}
      </>
    )
  } catch {
    return failed('The file is fine, but your browser could not save it. It may be out of space.')
  }
}

/** Keeps a copy of the learner's progress in a file, and brings it back. */
export function TransferProgress() {
  const progress = useProgress()
  const [message, setMessage] = useState<ReactNode>(null)
  const picker = useRef<HTMLInputElement>(null)
  const { evidence, status } = progress
  return (
    <>
      <SavedProgress progress={progress}>{message && <p className="mt-2">{message}</p>}</SavedProgress>
      <p className="mt-4 max-w-2xl text-fg-2">Browsers can clear saved data. Export a copy to keep it safe, or to continue in another browser. Importing adds to the progress you have here and never removes any. Code you are working on is not included.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button disabled={evidence.length === 0} onClick={() => {
          download(`patternlab-progress-${today()}.json`, writeProgressFile(evidence, new Date()))
          setMessage(<><Status tone="success">Exported</Status> {records(evidence.length)}. Look in your downloads.</>)
        }}><Download aria-hidden className="size-4" />Export progress</Button>
        <Button disabled={status === 'loading'} onClick={() => picker.current?.click()}><Upload aria-hidden className="size-4" />Import progress</Button>
        <input ref={picker} type="file" accept=".json,application/json" aria-label="Progress file" hidden onChange={async (event) => {
          const { files } = event.target
          const file = files?.[0]
          if (!file) return
          setMessage(await importFile(file))
          // So that choosing the same file again is noticed.
          if (picker.current) picker.current.value = ''
        }} />
      </div>
    </>
  )
}

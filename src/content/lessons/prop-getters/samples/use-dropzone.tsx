import type { ChangeEvent, DragEvent, HTMLAttributes, InputHTMLAttributes, KeyboardEvent } from 'react'
import { useRef, useState } from 'react'
import { callAll } from './use-tooltip'

export function useDropzone(onFiles: (files: File[]) => void) {
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const choose = () => input.current?.click()

  function getRootProps(page: HTMLAttributes<HTMLElement> = {}) {
    const { onClick, onKeyDown, onDragOver, onDragLeave, onDrop, ...props } = page
    return {
      role: 'button', tabIndex: 0, ...props,
      onClick: callAll(onClick, choose),
      onKeyDown: callAll(onKeyDown, (event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        choose()
      }),
      onDragOver: callAll(onDragOver, (event: DragEvent) => { event.preventDefault(); setOver(true) }),
      onDragLeave: callAll(onDragLeave, () => setOver(false)),
      onDrop: callAll(onDrop, (event: DragEvent) => {
        event.preventDefault()
        setOver(false)
        onFiles([...event.dataTransfer.files])
      }),
    }
  }

  function getInputProps({ onChange, ...props }: InputHTMLAttributes<HTMLInputElement> = {}) {
    const take = (event: ChangeEvent<HTMLInputElement>) => onFiles([...(event.target.files ?? [])])
    return { ...props, ref: input, type: 'file', hidden: true, onChange: callAll(onChange, take) }
  }

  return { over, getRootProps, getInputProps }
}

export function PhotoDrop({ onFiles }: { onFiles: (files: File[]) => void }) {
  const { over, getRootProps, getInputProps } = useDropzone(onFiles)
  return (
    <div {...getRootProps({ className: 'drop', 'aria-label': 'Add photos' })}>
      <input {...getInputProps({ accept: 'image/*', multiple: true })} />
      {over ? 'Let go to add them' : 'Drop photos here, or choose them'}
    </div>
  )
}

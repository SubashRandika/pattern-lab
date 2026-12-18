import { type FocusEvent, type HTMLAttributes, type MouseEvent, useId, useState } from 'react'

function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()
  const getTriggerProps = (props: HTMLAttributes<HTMLElement> = {}) => ({
    ...props,
    'aria-describedby': id,
    onMouseEnter: (event: MouseEvent<HTMLElement>) => { props.onMouseEnter?.(event); if (!event.defaultPrevented) setOpen(true) },
    onMouseLeave: (event: MouseEvent<HTMLElement>) => { props.onMouseLeave?.(event); if (!event.defaultPrevented) setOpen(false) },
    onFocus: (event: FocusEvent<HTMLElement>) => { props.onFocus?.(event); if (!event.defaultPrevented) setOpen(true) },
    onBlur: (event: FocusEvent<HTMLElement>) => { if (!event.defaultPrevented) setOpen(false) },
  })
  return { getTriggerProps, getTooltipProps: () => ({ id, role: 'tooltip', hidden: !open }) }
}

export function ExposureButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  const [help, setHelp] = useState('')
  return (
    <span className="tool">
      <button {...getTriggerProps({ onFocus: () => setHelp('Arrow keys: lighter or darker'), onBlur: () => setHelp('') })}>Exposure</button>
      <span {...getTooltipProps()}>Make the photo lighter or darker</span>
      <p>{help}</p>
    </span>
  )
}

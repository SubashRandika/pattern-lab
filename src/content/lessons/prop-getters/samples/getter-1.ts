import { type FocusEvent, type HTMLAttributes, type MouseEvent, useId, useState } from 'react'

export function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()

  function getTriggerProps(props: HTMLAttributes<HTMLElement> = {}) {
    return {
      ...props,
      'aria-describedby': id,
      onMouseEnter: (event: MouseEvent<HTMLElement>) => {
        props.onMouseEnter?.(event)
        setOpen(true)
      },
      onMouseLeave: (event: MouseEvent<HTMLElement>) => {
        props.onMouseLeave?.(event)
        setOpen(false)
      },
      onFocus: (event: FocusEvent<HTMLElement>) => {
        props.onFocus?.(event)
        setOpen(true)
      },
      onBlur: (event: FocusEvent<HTMLElement>) => {
        props.onBlur?.(event)
        setOpen(false)
      },
    }
  }

  return { getTriggerProps, tooltipProps: { id, role: 'tooltip', hidden: !open } }
}

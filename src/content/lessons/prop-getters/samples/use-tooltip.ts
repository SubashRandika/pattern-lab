import { type HTMLAttributes, type KeyboardEvent, useId, useState } from 'react'

/** Calls the page’s handler first. If it called `preventDefault`, the hook’s own is left out. */
export function callAll<E extends { defaultPrevented: boolean }>(
  page: ((event: E) => void) | undefined,
  own: (event: E) => void,
) {
  return (event: E) => {
    page?.(event)
    if (!event.defaultPrevented) own(event)
  }
}

/** Joins lists of ids, such as two descriptions, and leaves out what is missing. */
export const joinIds = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ') || undefined

export function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()
  const show = () => setOpen(true)
  const hide = () => setOpen(false)

  function getTriggerProps(page: HTMLAttributes<HTMLElement> = {}) {
    const { onMouseEnter, onMouseLeave, onFocus, onBlur, onKeyDown, ...props } = page
    return {
      ...props,
      'aria-describedby': joinIds(props['aria-describedby'], id),
      onMouseEnter: callAll(onMouseEnter, show),
      onMouseLeave: callAll(onMouseLeave, hide),
      onFocus: callAll(onFocus, show),
      onBlur: callAll(onBlur, hide),
      onKeyDown: callAll(onKeyDown, (event: KeyboardEvent) => { if (event.key === 'Escape') hide() }),
    }
  }

  function getTooltipProps(props: HTMLAttributes<HTMLElement> = {}) {
    return { ...props, id, role: 'tooltip', hidden: !open }
  }

  return { open, getTriggerProps, getTooltipProps }
}

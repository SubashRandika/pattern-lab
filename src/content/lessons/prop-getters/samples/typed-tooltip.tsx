import { type HTMLAttributes, useId, useState } from 'react'
import { callAll, joinIds } from './use-tooltip'

export function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()

  function getTriggerProps<E extends HTMLElement>({ onFocus, onBlur, ...props }: HTMLAttributes<E> = {}): HTMLAttributes<E> {
    return {
      ...props,
      'aria-describedby': joinIds(props['aria-describedby'], id),
      onFocus: callAll(onFocus, () => setOpen(true)),
      onBlur: callAll(onBlur, () => setOpen(false)),
    }
  }

  return { getTriggerProps, getTooltipProps: () => ({ id, role: 'tooltip', hidden: !open }) }
}

export function HelpLink() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  const [shown, setShown] = useState('')
  const linkProps = getTriggerProps<HTMLAnchorElement>({
    onFocus: (event) => setShown(event.currentTarget.pathname),
  })

  return (
    <span className="tool">
      <a href="/help/crop" {...linkProps}>Help</a>
      <span {...getTooltipProps()}>How cropping works</span>
      <p>{shown}</p>
    </span>
  )
}

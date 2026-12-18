import { type HTMLAttributes, useId, useState } from 'react'

type Props = HTMLAttributes<HTMLElement> & Record<string, unknown>

/** Joins every text, calls every function, and merges every object. */
function mergeAll(ours: Props, theirs: HTMLAttributes<HTMLElement>): Props {
  const merged: Props = { ...ours }
  for (const [key, value] of Object.entries(theirs)) {
    const mine: unknown = ours[key]
    if (typeof mine === 'string' && typeof value === 'string') merged[key] = `${mine} ${value}`
    else if (typeof mine === 'function' && typeof value === 'function') merged[key] = (...args: unknown[]) => { value(...args); mine(...args) }
    else if (typeof mine === 'object' && typeof value === 'object') merged[key] = { ...mine, ...value }
    else merged[key] = value
  }
  return merged
}

function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()
  return {
    getTriggerProps: (props: HTMLAttributes<HTMLElement> = {}) => mergeAll({ 'aria-describedby': id, onFocus: () => setOpen(true), onBlur: () => setOpen(false) }, props),
    getTooltipProps: (props: HTMLAttributes<HTMLElement> = {}) => mergeAll({ id, role: 'tooltip', hidden: !open }, props),
  }
}

export function SharpenButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  return (
    <span className="tool">
      <button {...getTriggerProps()}>Sharpen</button>
      <span {...getTooltipProps({ id: 'sharpen-tip', className: 'tip' })}>Make the edges clearer</span>
    </span>
  )
}

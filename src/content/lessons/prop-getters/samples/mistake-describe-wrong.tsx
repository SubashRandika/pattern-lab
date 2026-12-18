import { type HTMLAttributes, useId, useState } from 'react'

function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()
  return {
    getTriggerProps: (props: HTMLAttributes<HTMLElement> = {}) => ({ 'aria-describedby': id, onFocus: () => setOpen(true), onBlur: () => setOpen(false), ...props }),
    getTooltipProps: () => ({ id, role: 'tooltip', hidden: !open }),
  }
}

export function BlurButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  return (
    <span className="tool">
      <button {...getTriggerProps({ 'aria-describedby': 'blur-key' })}>Blur</button>
      <span {...getTooltipProps()}>Soften the whole photo</span>
      <span id="blur-key" hidden>Shortcut: B</span>
    </span>
  )
}

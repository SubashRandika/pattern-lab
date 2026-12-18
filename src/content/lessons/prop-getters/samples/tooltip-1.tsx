import { useId, useState } from 'react'

function useTooltip() {
  const [open, setOpen] = useState(false)
  const id = useId()
  return {
    triggerProps: {
      'aria-describedby': id,
      onMouseEnter: () => setOpen(true),
      onMouseLeave: () => setOpen(false),
      onFocus: () => setOpen(true),
      onBlur: () => setOpen(false),
    },
    tooltipProps: { id, role: 'tooltip', hidden: !open },
  }
}

export function CropButton() {
  const { triggerProps, tooltipProps } = useTooltip()
  return (
    <span className="tool">
      <button {...triggerProps}>Crop</button>
      <span {...tooltipProps}>Cut off the edges of the photo</span>
    </span>
  )
}

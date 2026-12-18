import { type FocusEvent, useId, useState } from 'react'

type Options = { onTriggerFocus?: (event: FocusEvent) => void; describedBy?: string }

function useTooltip({ onTriggerFocus, describedBy }: Options = {}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return {
    triggerProps: {
      'aria-describedby': describedBy ? `${describedBy} ${id}` : id,
      onMouseEnter: () => setOpen(true),
      onMouseLeave: () => setOpen(false),
      onFocus: (event: FocusEvent) => {
        onTriggerFocus?.(event)
        setOpen(true)
      },
      onBlur: () => setOpen(false),
    },
    tooltipProps: { id, role: 'tooltip', hidden: !open },
  }
}

export function CropButton() {
  const [help, setHelp] = useState('')
  const showHelp = () => setHelp('Drag the corners, then press Enter')
  const { triggerProps, tooltipProps } = useTooltip({ onTriggerFocus: showHelp, describedBy: 'crop-key' })

  return (
    <span className="tool">
      <button {...triggerProps}>Crop</button>
      <span {...tooltipProps}>Cut off the edges of the photo</span>
      <span id="crop-key" hidden>Shortcut: C</span>
      <p>{help}</p>
    </span>
  )
}

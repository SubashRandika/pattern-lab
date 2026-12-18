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
  const [help, setHelp] = useState('')
  const showHelp = () => setHelp('Drag the corners, then press Enter')

  return (
    <span className="tool">
      <button {...triggerProps} onFocus={showHelp} aria-describedby="crop-key">Crop</button>
      <span {...tooltipProps}>Cut off the edges of the photo</span>
      <span id="crop-key" hidden>Shortcut: C</span>
      <p>{help}</p>
    </span>
  )
}

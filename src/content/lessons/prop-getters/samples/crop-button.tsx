import { useState } from 'react'
import { useTooltip } from './use-tooltip'

export function CropButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  const [help, setHelp] = useState('')
  const showHelp = () => setHelp('Drag the corners, then press Enter')

  return (
    <span className="tool">
      <button {...getTriggerProps({ onFocus: showHelp, 'aria-describedby': 'crop-key' })}>Crop</button>
      <span {...getTooltipProps({ className: 'tip' })}>Cut off the edges of the photo</span>
      <span id="crop-key" hidden>Shortcut: C</span>
      <p>{help}</p>
    </span>
  )
}

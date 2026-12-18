import { useState } from 'react'
import { useTooltip } from './use-tooltip'

export function RotateButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  const [help, setHelp] = useState('')

  return (
    <span className="tool">
      <button {...getTriggerProps({ onFocus: () => setHelp('Press R to turn it') })}>Rotate</button>
      <span {...getTooltipProps()}>Turn the photo by 90°</span>
      <p>{help}</p>
    </span>
  )
}

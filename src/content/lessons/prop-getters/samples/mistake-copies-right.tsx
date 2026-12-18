import { useState } from 'react'
import { useTooltip } from './use-tooltip'

export function ExposureButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  const [help, setHelp] = useState('')
  return (
    <span className="tool">
      <button {...getTriggerProps({ onFocus: () => setHelp('Arrow keys: lighter or darker'), onBlur: () => setHelp('') })}>Exposure</button>
      <span {...getTooltipProps()}>Make the photo lighter or darker</span>
      <p>{help}</p>
    </span>
  )
}

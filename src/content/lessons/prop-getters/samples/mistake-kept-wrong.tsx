import { useMemo } from 'react'
import { useTooltip } from './use-tooltip'

export function FlipButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const tooltip = useMemo(() => getTooltipProps(), [])

  return (
    <span className="tool">
      <button {...getTriggerProps()}>Flip</button>
      <span {...tooltip}>Mirror the photo</span>
    </span>
  )
}

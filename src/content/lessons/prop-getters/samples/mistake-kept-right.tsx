import { useTooltip } from './use-tooltip'

export function FlipButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()

  return (
    <span className="tool">
      <button {...getTriggerProps()}>Flip</button>
      <span {...getTooltipProps()}>Mirror the photo</span>
    </span>
  )
}

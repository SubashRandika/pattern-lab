import { useTooltip } from './use-tooltip'

export function SharpenButton() {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  return (
    <span className="tool">
      <button {...getTriggerProps()}>Sharpen</button>
      <span {...getTooltipProps({ id: 'sharpen-tip', className: 'tip' })}>Make the edges clearer</span>
    </span>
  )
}

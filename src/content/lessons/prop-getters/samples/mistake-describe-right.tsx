import { useTooltip } from './use-tooltip'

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

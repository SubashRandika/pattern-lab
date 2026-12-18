import { useTooltip } from './use-tooltip'

export function ZoomButton({ log }: { log: (line: string) => void }) {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  return (
    <span className="tool">
      <button {...getTriggerProps({ onFocus: (event) => { log('page'); event.preventDefault() } })}>Zoom</button>
      <span {...getTooltipProps()}>Make the photo bigger</span>
    </span>
  )
}

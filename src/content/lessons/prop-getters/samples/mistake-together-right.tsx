import { useTooltip } from './use-tooltip'

function ToolButton({ label, tip }: { label: string; tip: string }) {
  const { getTriggerProps, getTooltipProps } = useTooltip()
  return <span className="tool"><button {...getTriggerProps()}>{label}</button><span {...getTooltipProps()}>{tip}</span></span>
}

export function Toolbar() {
  return (
    <div role="toolbar" aria-label="Photo">
      <ToolButton label="Crop" tip="Cut off the edges" />
      <ToolButton label="Rotate" tip="Turn it by 90°" />
      <ToolButton label="Flip" tip="Mirror it" />
      <Canvas />
    </div>
  )
}

function Canvas() {
  return <canvas width={640} height={480} aria-label="The photo" />
}

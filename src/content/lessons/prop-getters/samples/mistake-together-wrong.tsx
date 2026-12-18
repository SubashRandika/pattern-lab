import { useTooltip } from './use-tooltip'

export function Toolbar() {
  const crop = useTooltip()
  const rotate = useTooltip()
  const flip = useTooltip()

  return (
    <div role="toolbar" aria-label="Photo">
      <span className="tool"><button {...crop.getTriggerProps()}>Crop</button><span {...crop.getTooltipProps()}>Cut off the edges</span></span>
      <span className="tool"><button {...rotate.getTriggerProps()}>Rotate</button><span {...rotate.getTooltipProps()}>Turn it by 90°</span></span>
      <span className="tool"><button {...flip.getTriggerProps()}>Flip</button><span {...flip.getTooltipProps()}>Mirror it</span></span>
      <Canvas />
    </div>
  )
}

function Canvas() {
  return <canvas width={640} height={480} aria-label="The photo" />
}

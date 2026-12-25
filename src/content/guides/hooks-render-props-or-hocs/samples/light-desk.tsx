import { Component } from 'react'
import { useCountdown } from './use-countdown'

type Props = { left: number; onLights: () => void }

/** From 2017. It works, so it stays. */
class OldLightDesk extends Component<Props> {
  componentDidUpdate(before: Props) {
    if (before.left > 0 && this.props.left === 0) this.props.onLights()
  }

  render() {
    return <p>Stage lights in {this.props.left}</p>
  }
}

export function LightDesk({ onLights }: { onLights: () => void }) {
  return <OldLightDesk left={useCountdown(20)} onLights={onLights} />
}

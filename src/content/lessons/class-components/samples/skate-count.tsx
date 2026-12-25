import { Component } from 'react'
import { watch } from './rink'

type Props = { size: number }
type State = { left: number }

export class SkateCount extends Component<Props, State> {
  state: State = { left: 0 }
  stop = () => {}

  start() {
    this.stop = watch(this.props.size, (left) => this.setState({ left }))
  }

  componentDidMount() {
    this.start()
  }

  componentDidUpdate(before: Props) {
    if (before.size === this.props.size) return
    this.stop()
    this.start()
  }

  componentWillUnmount() {
    this.stop()
  }

  render() {
    return <p>Size {this.props.size}: {this.state.left} pairs left</p>
  }
}

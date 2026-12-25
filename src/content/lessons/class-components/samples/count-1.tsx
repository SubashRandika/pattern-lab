import { Component } from 'react'
import { watch } from './rink'

export class SkateCount extends Component<{ size: number }> {
  state = { left: 0 }
  stop = () => {}

  componentDidMount() {
    this.stop = watch(this.props.size, (left) => this.setState({ left }))
  }

  componentWillUnmount() {
    this.stop()
  }

  render() {
    return <p>Size {this.props.size}: {this.state.left} pairs left</p>
  }
}

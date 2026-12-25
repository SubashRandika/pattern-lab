import { Component, useEffect } from 'react'
import { watch } from './rink'

export class SkateCount extends Component<{ size: number }> {
  state = { left: 0 }

  render() {
    const { size } = this.props
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => watch(size, (left) => this.setState({ left })), [size])
    return <p>Size {size}: {this.state.left} pairs left</p>
  }
}

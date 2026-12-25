import { Component } from 'react'
import { watch } from './rink'

export class SkateCount extends Component<{ size: number }> {
  state = { left: 0 }
  stop = () => {}
  tell = (left: number) => this.setState({ left })

  componentDidMount() {
    this.stop = watch(this.props.size, this.tell)
  }
  componentDidUpdate(before: { size: number }) {
    if (before.size === this.props.size) return
    this.stop()
    this.stop = watch(this.props.size, this.tell)
  }
  componentWillUnmount() {
    this.stop()
  }
  render() {
    return <p>{this.state.left} pairs left</p>
  }
}

import { Component } from 'react'
import { reserve } from './rink'

export class ReserveButton extends Component<{ size: number }> {
  state = { message: 'Reserve' }

  reserve = async () => {
    const { size } = this.props
    await reserve(size)
    this.setState({ message: `Size ${size} is yours` })
  }

  render() {
    return <button onClick={this.reserve}>{this.state.message}</button>
  }
}

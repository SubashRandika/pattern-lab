import { Component } from 'react'
import { reserve } from './rink'

export class ReserveButton extends Component<{ size: number }> {
  state = { message: 'Reserve' }

  reserve = async () => {
    await reserve(this.props.size)
    this.setState({ message: `Size ${this.props.size} is yours` })
  }

  render() {
    return <button onClick={this.reserve}>{this.state.message}</button>
  }
}

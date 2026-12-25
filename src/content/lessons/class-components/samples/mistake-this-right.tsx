import { Component } from 'react'

export class LapCounter extends Component {
  state = { laps: 0 }

  add = () => {
    this.setState({ laps: this.state.laps + 1 })
  }

  render() {
    return <button onClick={this.add}>{this.state.laps} laps</button>
  }
}

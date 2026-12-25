import { Component, PureComponent } from 'react'

class Queue extends PureComponent<{ names: string[] }> {
  render() {
    return <p>Waiting: {this.props.names.join(', ')}</p>
  }
}

export class Desk extends Component {
  state = { names: ['Ann'] }

  join = () => {
    this.state.names.push('Bo')
    this.setState({ names: this.state.names })
  }

  render() {
    return (
      <>
        <Queue names={this.state.names} />
        <button onClick={this.join}>Join</button>
      </>
    )
  }
}

import { Component } from 'react'

export class Lane extends Component<{ number: number }> {
  componentDidMount() {
    console.log('mount')
  }

  componentDidUpdate() {
    console.log('update')
  }

  componentWillUnmount() {
    console.log('unmount')
  }

  render() {
    console.log('render')
    return <p>Lane {this.props.number}</p>
  }
}

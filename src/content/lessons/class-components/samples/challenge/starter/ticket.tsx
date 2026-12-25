import { Component } from 'react'

export type Rink = {
  /** Tells how many pairs are left, now and after each change. Returns a function that ends it. */
  watch: (size: number, tell: (left: number) => void) => () => void
  /** Is done when the rink has kept a pair of this size. */
  reserve: (size: number) => Promise<void>
}
export type TicketProps = { rink: Rink; size: number }

export class Ticket extends Component<TicketProps> {
  state = { left: 0, name: '', message: '' }

  componentDidMount() {
    const { rink, size } = this.props
    rink.watch(size, (left) => this.setState({ left }))
  }

  reserve = async () => {
    await this.props.rink.reserve(this.props.size)
    this.setState({ message: `Size ${this.props.size} is reserved` })
  }

  clear() {
    this.setState({ name: '' })
  }

  render() {
    const { left, name, message } = this.state
    return (
      <section>
        <p>{left} pairs left</p>
        <label>
          Name <input value={name} onChange={(event) => this.setState({ name: event.target.value })} />
        </label>
        <button onClick={this.clear}>Clear the name</button>
        <button onClick={this.reserve}>Reserve</button>
        <p role="status">{message}</p>
      </section>
    )
  }
}

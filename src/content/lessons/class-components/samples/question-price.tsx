import { Component } from 'react'

type Props = { member: boolean }

export class Price extends Component<Props> {
  state = { pairs: 1, price: this.props.member ? 4 : 6 }

  more = () => {
    this.setState({ pairs: this.state.pairs + 1 })
  }

  render() {
    const { pairs, price } = this.state
    return <button onClick={this.more}>{pairs} for €{pairs * price}</button>
  }
}

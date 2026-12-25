import { Component } from 'react'

type Props = { amount: number; currency: string }

export class AuctionPrice extends Component<Props> {
  static defaultProps = { currency: '€' }

  render() {
    return <span>{this.props.currency}{this.props.amount}</span>
  }
}

import { Component } from 'react'
import { CurrencyContext } from './currency'

type Props = { stamp: string; price: number }

export class OfferForm extends Component<Props, { offer: number }> {
  static contextType = CurrencyContext
  declare context: string

  state = { offer: this.props.price }

  componentDidUpdate(before: Props) {
    if (before.stamp === this.props.stamp) return
    this.setState({ offer: this.props.price })
  }

  render() {
    return (
      <label>
        Your offer for {this.props.stamp}, in {this.context}
        <input
          type="number"
          value={this.state.offer}
          onChange={(event) => this.setState({ offer: +event.target.value })}
        />
      </label>
    )
  }
}

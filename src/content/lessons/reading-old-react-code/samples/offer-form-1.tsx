import { Component } from 'react'

type Props = { stamp: string; price: number }

export class OfferForm extends Component<Props, { offer: number }> {
  static contextTypes = { currency: () => null }
  declare context: { currency?: string }

  state = { offer: this.props.price }

  componentWillReceiveProps(next: Props) {
    this.setState({ offer: next.price })
  }

  render() {
    return (
      <label>
        Your offer for {this.props.stamp}, in {this.context.currency}
        <input
          type="number"
          value={this.state.offer}
          onChange={(event) => this.setState({ offer: +event.target.value })}
        />
      </label>
    )
  }
}

import { Component } from 'react'

type Props = { note: string }

export class NoteField extends Component<Props, { text: string }> {
  state = { text: this.props.note }

  UNSAFE_componentWillReceiveProps(next: Props) {
    this.setState({ text: next.note })
  }

  render() {
    return (
      <input
        aria-label="Note"
        value={this.state.text}
        onChange={(event) => this.setState({ text: event.target.value })}
      />
    )
  }
}

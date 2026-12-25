import { Component } from 'react'

type Props = { note: string }

export class NoteField extends Component<Props, { text: string }> {
  state = { text: this.props.note }

  componentDidUpdate(before: Props) {
    if (before.note === this.props.note) return
    this.setState({ text: this.props.note })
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

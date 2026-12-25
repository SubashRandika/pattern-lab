import { Component } from 'react'
import { useSkatesLeft } from './use-skates-left'

type Props = { size: number; left: number }

/** 400 lines in the real app. Nobody wants to move it this week. */
class OldTicket extends Component<Props> {
  render() {
    const { size, left } = this.props
    return <p>{left > 0 ? `Ticket for size ${size}` : 'Sold out'}</p>
  }
}

/** The pages use this one. It calls the hook, and hands over a prop. */
export function Ticket({ size }: { size: number }) {
  return <OldTicket size={size} left={useSkatesLeft(size)} />
}

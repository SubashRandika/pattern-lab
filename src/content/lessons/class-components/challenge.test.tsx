import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Component } from 'react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/ticket'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/ticket'
import * as afterEveryRender from './samples/challenge/wrong/after-every-render'
import * as clearsOnlyTheState from './samples/challenge/wrong/clears-only-the-state'
import * as losesTheName from './samples/challenge/wrong/loses-the-name'
import * as namesTheLatestSize from './samples/challenge/wrong/names-the-latest-size'
import * as neverStops from './samples/challenge/wrong/never-stops'
import * as onlyWhenItAppears from './samples/challenge/wrong/only-when-it-appears'
import * as startsANewTicket from './samples/challenge/wrong/starts-a-new-ticket'

const names = checks(solution).map((c) => c.name)
const [, otherSize, gone, message, clears, stays, typing] = names

// The method without its class throws in an event handler, which Vitest would count as a failure of its own.
const swallow = (event: ErrorEvent) => event.preventDefault()
beforeEach(() => window.addEventListener('error', swallow))
afterEach(() => window.removeEventListener('error', swallow))

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes three', async () => expect(await failedChecks(checks(starter))).toEqual([otherSize, gone, message, clears]))
test('there are seven checks', () => expect(names).toHaveLength(7))

test('a class without the faults passes too', async () => {
  class Ticket extends Component<solution.TicketProps> {
    state = { left: 0, name: '', message: '' }
    stop = () => {}
    start() { this.stop = this.props.rink.watch(this.props.size, (left) => this.setState({ left })) }
    componentDidMount() { this.start() }
    componentDidUpdate(before: solution.TicketProps) { if (before.size !== this.props.size) { this.stop(); this.start() } }
    componentWillUnmount() { this.stop() }
    reserve = async () => { const { rink, size } = this.props; await rink.reserve(size); this.setState({ message: `Size ${size} is reserved` }) }
    render() {
      const { left, name, message } = this.state
      return <><p>{left} pairs left</p><label>Name <input value={name} onChange={(e) => this.setState({ name: e.target.value })} /></label><button onClick={() => this.setState({ name: '' })}>Clear the name</button><button onClick={this.reserve}>Reserve</button><p role="status">{message}</p></>
    }
  }
  expect(await failedChecks(checks({ Ticket }))).toEqual([])
})

test.each([
  ['watches only when it appears', onlyWhenItAppears, [otherSize]],
  ['never stops', neverStops, [gone]],
  ['names the latest size', namesTheLatestSize, [message]],
  ['clears only the state', clearsOnlyTheState, [clears]],
  ['loses the name', losesTheName, [stays]],
  ['starts a new ticket for each size', startsANewTicket, [message, stays]],
  ['watches again after every render', afterEveryRender, [typing]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the starter shows the problem: size 42 has the number of size 38', async () => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Size 42' }))
  expect(screen.getByText('5 pairs left')).toBeInTheDocument()
})

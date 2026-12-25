// bin-list-container.tsx
import { Component } from 'react'
import { BinList } from './bin-list-1'
import { getBins, watchBins } from './bins'

export class BinListContainer extends Component {
  state = { bins: getBins() }
  stop = () => {}

  componentDidMount() {
    this.stop = watchBins(() => this.setState({ bins: getBins() }))
  }

  componentWillUnmount() {
    this.stop()
  }

  render() {
    return <BinList bins={this.state.bins} />
  }
}

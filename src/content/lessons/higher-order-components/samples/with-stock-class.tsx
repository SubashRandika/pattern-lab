import { Component, type ComponentType } from 'react'
import { stockOf, watchStock, type Id, type Stock } from './shop'

export function withStock<P extends Id>(Inner: ComponentType<P & Stock>) {
  return class WithStock extends Component<P, { record: Stock }> {
    state = { record: stockOf(this.props.id) }
    stop = () => {}
    read = () => this.setState({ record: stockOf(this.props.id) })

    componentDidMount() {
      this.stop = watchStock(this.read)
    }

    componentDidUpdate(before: P) {
      if (before.id !== this.props.id) this.read()
    }

    componentWillUnmount() {
      this.stop()
    }

    render() {
      return <Inner {...this.props} {...this.state.record} />
    }
  }
}

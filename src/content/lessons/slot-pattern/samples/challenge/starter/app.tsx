import { Panel, PanelActions, PanelFooter, PanelHelp } from './panel'

const LoansFooter = () => <PanelFooter>12 loans this week</PanelFooter>

// LoansFooter belongs at the bottom, and Panel does not find it.
// Give Panel the props actions, help and footer, and use them here.
export function App() {
  return (
    <Panel title="Loans">
      <LoansFooter />
      <PanelActions><button onClick={() => console.log('Exported')}>Export</button></PanelActions>
      <PanelHelp><p>A loan lasts three weeks.</p></PanelHelp>
      <p>Ada has borrowed Dune.</p>
    </Panel>
  )
}

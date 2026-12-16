import { Dialog } from './dialog-3'

export function App() {
  return (
    <Dialog
      title="Rename a live project"
      text="Links to the old name will stop working."
      typeToConfirm="Website"
      field="New name"
      confirmText="Rename"
      onConfirm={(value) => console.log('Renamed to', value)}
      onClose={() => console.log('Closed')}
    />
  )
}

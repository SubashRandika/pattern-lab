import { ErrorNotice, Notice, UndoNotice } from './notice'

// Once the notices accept children, put each text between the tags.
export function App() {
  const close = () => console.log('Closed')
  return (
    <>
      <Notice text="Your changes are saved." onClose={close} />
      <ErrorNotice text="The photo was not sent." onRetry={() => console.log('Trying again')} onClose={close} />
      <UndoNotice text="Three files moved to Archive." onUndo={() => console.log('Moved back')} onClose={close} />
    </>
  )
}

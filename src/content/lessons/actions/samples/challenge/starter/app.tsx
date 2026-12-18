import { createRenameForm, type Renamed } from './rename-form'

/** A slow server: longer names take longer, and #random is taken. */
async function renameChannel(name: string): Promise<Renamed> {
  await new Promise((resolve) => setTimeout(resolve, name.length * 100))
  if (name === 'random') return { ok: false, error: '#random is taken.' }
  return { ok: true, name }
}

const RenameForm = createRenameForm(renameChannel)

export function App() {
  return <RenameForm />
}

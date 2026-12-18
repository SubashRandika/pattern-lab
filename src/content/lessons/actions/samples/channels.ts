export type Renamed = { ok: true; name: string } | { ok: false; error: string }

const taken = ['random', 'announcements']
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** The chat server. Longer names take longer, so two quick renames can cross. */
export async function renameChannel(name: string): Promise<Renamed> {
  await wait(name.length * 100)
  // A very long name makes this server fail: an error that nobody expects.
  if (name.length > 20) throw new Error('The server did not answer')
  if (name === '') return { ok: false, error: 'Give the channel a name.' }
  if (taken.includes(name)) return { ok: false, error: `#${name} is taken.` }
  return { ok: true, name }
}

export async function setMuted(muted: boolean) {
  await wait(300)
  return muted
}

export async function setTopic(topic: string) {
  await wait(topic.length * 100)
  return topic
}

export type Level = 'Beginner' | 'Intermediate' | 'Advanced'
export type Proposal = { title: string; abstract: string; level: Level }

export const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced']
export const lengths: Record<Level, string> = {
  Beginner: 'Beginner talks last 20 minutes.',
  Intermediate: 'Intermediate talks last 30 minutes.',
  Advanced: 'Advanced talks last 45 minutes.',
}

/** A pretend server. `wait` is how long it takes to answer, in milliseconds. */
export const server = { wait: 1000, sent: [] as Proposal[], drafts: [] as Proposal[] }

function read(data: FormData): Proposal {
  return { title: String(data.get('title') ?? ''), abstract: String(data.get('abstract') ?? ''), level: String(data.get('level') ?? 'Intermediate') as Level }
}

export async function submitProposal(data: FormData): Promise<Proposal> {
  const proposal = read(data)
  await new Promise((resolve) => setTimeout(resolve, server.wait))
  server.sent.push(proposal)
  return proposal
}

export async function saveDraft(data: FormData): Promise<Proposal> {
  const draft = read(data)
  await new Promise((resolve) => setTimeout(resolve, server.wait))
  server.drafts.push(draft)
  return draft
}

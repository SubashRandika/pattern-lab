import { ProposalForm, type Proposal } from './proposal-form'

/** A server that takes a second, and writes in the console what it received. */
const server = (what: string) => async (data: FormData) => {
  const proposal = Object.fromEntries(['title', 'abstract', 'level'].map((name) => [name, String(data.get(name) ?? '')])) as Proposal
  await new Promise((resolve) => setTimeout(resolve, 1000))
  console.log(what, proposal.title, proposal.level)
  return proposal
}

export function App() {
  return <ProposalForm submitProposal={server('Sent:')} saveDraft={server('Draft saved:')} />
}

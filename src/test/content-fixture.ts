/* eslint-disable @typescript-eslint/no-explicit-any -- tests deliberately build invalid content */
const topic = (id: string, title: string) => ({
  id, slug: id, title, summary: 'A summary.', aliases: [] as string[], category: 'composition', classification: 'component-pattern',
  difficulty: 'intermediate', minutes: 40, prerequisites: ['Components'], objectives: ['Explain it', 'Build it'], related: [] as string[],
})
const prose = [{ type: 'prose', text: 'Text.' }]
const options = () => [{ text: 'Right', correct: true, because: 'It is.' }, { text: 'Wrong', correct: false, because: 'It is not.' }]
const ask = (id: string, kind: string, rest: object) => ({ id, kind, prompt: 'Which?', objective: 0, ...rest })

/** Smallest content that passes every rule. Deliberately loose types, so tests can break it. */
export function validContent(): any {
  return {
    topics: [topic('one', 'One'), topic('two', 'Two')],
    paths: [{ id: 'path', slug: 'path', title: 'Path', summary: 'A path.', prerequisites: [], objectives: ['Learn'], lessons: ['one', 'two'] }],
    scenes: { two: { nodes: [{ id: 'a', kind: 'component', label: 'A', at: [0, 0], about: 'A.' }, { id: 'b', kind: 'component', label: 'B', at: [0, 1], about: 'B.' }], edges: [], steps: [{ id: 's', title: 'S', caption: 'S.', code: { sample: 'basic.tsx', lines: [1, 2] } }, { id: 't', title: 'T', caption: 'T.' }] } },
    lessons: [{
      id: 'one', discover: prose, concept: prose,
      scene: {
        nodes: [{ id: 'a', kind: 'component', label: 'A', at: [0, 0], about: 'The parent.' }, { id: 'b', kind: 'state', label: 'B', at: [1, 1], about: 'Its state.' }],
        edges: [{ id: 'e', from: 'a', to: 'b', kind: 'renders' }],
        steps: [{ id: 's', title: 'Start', caption: 'A renders B.', set: { a: { status: 'rendering' } }, flow: ['e'], runs: ['A'] }, { id: 's2', title: 'End', caption: 'Done.' }],
      },
      implementation: [{ stage: 'basic', title: 'Basic', sample: 'basic.tsx', notes: [{ lines: [1, 2], text: 'Note.' }] }],
      playground: { files: ['app.tsx'], entry: 'app.tsx', tryThis: ['Change it.'] },
      applications: [{ title: 'Tabs', why: 'Because.' }],
      mistakes: [{ title: 'Mistake', kind: 'implementation', wrong: 'wrong.tsx', right: 'right.tsx', why: 'Because.' }],
      assessment: [
        ask('q1', 'single', { options: options() }), ask('q2', 'identify', { options: options() }), ask('q3', 'scenario', { options: options() }),
        ask('q4', 'boolean', { answer: true, because: 'Yes.' }), ask('q5', 'predict', { sample: 'basic.tsx', options: options() }),
        ask('q6', 'spot-bug', { sample: 'wrong.tsx', line: 2, because: 'There.' }),
      ],
      challenge: { brief: 'Build it.', instructions: ['Do it.'], hints: ['1', '2', '3'], starter: ['starter.tsx'], solution: ['solution.tsx'], spec: 'spec.tsx', explanation: prose },
      references: [{ title: 'React', url: 'https://react.dev' }],
    }],
  }
}

export function brokenBy(change: (content: any) => void) {
  const content = structuredClone(validContent())
  change(content)
  return content
}

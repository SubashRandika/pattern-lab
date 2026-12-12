import { allSections } from '@/lib/sections'

/* eslint-disable @typescript-eslint/no-explicit-any -- tests deliberately build invalid content */
const topic = (id: string, title: string) => ({
  id, slug: id, title, summary: 'A summary.', pitch: '`A` holds `B`.', figure: [{ shape: 'square', box: [0, 0, 10, 10] }], aliases: [] as string[], category: 'composition', classification: 'component-pattern',
  difficulty: 'intermediate', minutes: 40, prerequisites: ['Components'], objectives: ['Explain it', 'Build it'], related: [] as string[],
  secondary: [] as string[], standing: 'recommended', source: { from: 'react' }, reviewed: '2026-01-31', sections: [...allSections],
})
const prose = [{ type: 'prose', text: 'Text.' }]
const options = () => [{ text: 'Right', correct: true, because: 'It is.' }, { text: 'Wrong', correct: false, because: 'It is not.' }]
const ask = (id: string, kind: string, rest: object) => ({ id, kind, prompt: 'Which?', objective: 0, ...rest })

/** Smallest content that passes every rule. Deliberately loose types, so tests can break it. */
export function validContent(): any {
  return {
    topics: [topic('one', 'One'), topic('two', 'Two')],
    paths: [{ id: 'path', slug: 'path', title: 'Path', summary: 'A path.', prerequisites: [], objectives: ['Learn'], lessons: ['one', 'two'] }],
    lessons: [{
      id: 'one', cast: { square: ['A'], ring: ['B'] }, recap: { idea: 'A holds B.', sample: 'basic.tsx', use: ['Often.'], avoid: ['Seldom.'], remember: ['It.'] }, discover: prose, concept: prose,
      scene: {
        nodes: [{ id: 'a', kind: 'component', label: 'A', at: [0, 0], about: 'The parent.', shape: 'square' }, { id: 'b', kind: 'state', label: 'B', at: [1, 1], about: 'Its state.', shape: 'ring' }],
        edges: [{ id: 'e', from: 'a', to: 'b', kind: 'renders' }],
        steps: [{ id: 's', title: 'Start', caption: 'A renders B.', set: { a: { status: 'rendering' } }, flow: ['e'], runs: ['A'] }, { id: 's2', title: 'End', caption: 'Done.' }],
      },
      implementation: [{ stage: 'basic', title: 'Basic', sample: 'basic.tsx', notes: [{ lines: [1, 2], text: 'Note.' }] }],
      playground: { files: ['app.tsx'], entry: 'app.tsx', component: 'App', tryThis: ['Change it.'] },
      applications: [{ title: 'Tabs', why: 'Because.' }],
      mistakes: [{ title: 'Mistake', kind: 'implementation', wrong: 'wrong.tsx', right: 'right.tsx', why: 'Because.' }],
      assessment: [
        ask('q1', 'single', { options: options() }), ask('q2', 'identify', { options: options() }), ask('q3', 'scenario', { options: options() }),
        ask('q4', 'boolean', { answer: true, because: 'Yes.' }), ask('q5', 'predict', { sample: 'basic.tsx', options: options() }),
        ask('q6', 'spot-bug', { sample: 'wrong.tsx', line: 2, because: 'There.' }),
      ],
      challenge: { title: 'Build', kind: 'build', objective: 1, brief: 'Build it.', instructions: ['Do it.'], hints: ['1', '2', '3'], starter: ['starter/part.tsx', 'starter/app.tsx'], solution: ['solution/part.tsx'], spec: 'spec.tsx', explanation: prose },
      references: [{ title: 'React', url: 'https://react.dev' }],
    }],
    guides: [{
      id: 'a-or-b', slug: 'a-or-b', title: 'A or B', summary: 'Which?', figure: [{ shape: 'square', box: [0, 0, 10, 10] }], reviewed: '2026-01-31', cast: { square: ['A'] }, scenario: prose,
      approaches: [{ name: 'A', solves: 'This.', sample: 'a.tsx', limits: ['Slow.'], lesson: 'one' }, { name: 'B', solves: 'That.', sample: 'b.tsx', limits: ['Long.'] }],
      differences: ['Speed', 'Size', 'Work'].map((about) => ({ about, values: ['Low', 'High'] })),
      decide: [
        { id: 'first', ask: 'Big?', answers: [{ text: 'No', choose: 'A', because: 'It is small.', approaches: ['A'] }, { text: 'Yes', to: 'second' }] },
        { id: 'second', ask: 'Shared?', answers: [{ text: 'Yes', choose: 'B', because: 'It is shared.', approaches: ['B'] }, { text: 'No', choose: 'Neither', because: 'No need.', approaches: [] }] },
      ],
      recommendation: prose, unless: ['It is tiny.'], references: [{ title: 'React', url: 'https://react.dev' }],
    }],
  }
}

/** The same lesson as a short one: only the sections every lesson has. */
export function shorten(content: any) {
  for (const part of ['scene', 'playground', 'applications', 'challenge']) delete content.lessons[0][part]
  content.topics[0].sections = ['discover', 'concept', 'implementation', 'mistakes', 'assessment']
}

export function brokenBy(change: (content: any) => void) {
  const content = structuredClone(validContent())
  change(content)
  return content
}

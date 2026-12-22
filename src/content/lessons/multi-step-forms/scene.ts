import type { Scene } from '@/engines/viz/scene-schema'

const form = (from: number, to: number) => ({ sample: 'adoption-form.tsx', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'form', kind: 'component', label: 'AdoptionForm', shape: 'frame', at: [1.5, 0], about: 'Keeps the answers and the current step, by its name. It stays on the page the whole time.' },
    { id: 'rescue', kind: 'function', label: 'the rescue', at: [3.1, 0], about: 'Receives the application when it is sent.' },
    { id: 'answers', kind: 'state', label: 'answers', shape: 'ring', at: [0, 1.3], about: 'Every answer of every step, above the steps, so that Back and Change find them again.' },
    { id: 'steps', kind: 'function', label: 'stepsFor', shape: 'square', at: [1.5, 1.3], about: 'Works the steps out from the answers at every render. They are never kept.' },
    { id: 'applies', kind: 'function', label: 'whatApplies', shape: 'bar', at: [3.1, 1.3], about: 'The same rules that decide what is asked decide what is sent.' },
    { id: 'home', kind: 'component', label: 'HomeFields', shape: 'circle', at: [0, 2.7], about: 'The questions about the home. The fence is asked only for a house with a garden.' },
    { id: 'step', kind: 'component', label: 'StepForm', shape: 'triangle', at: [1.5, 2.7], about: 'One step, and a form of its own: the browser checks only its fields. Back is above the heading, and Next at the end.' },
    { id: 'pets', kind: 'component', label: 'PetFields', at: [3.1, 2.7], about: 'The other pets: a group that repeats, each with an id made when it is added.' },
  ],
  edges: [
    { id: 'answer', from: 'home', to: 'answers', kind: 'event' },
    { id: 'work-out', from: 'answers', to: 'steps', kind: 'calls' },
    { id: 'render', from: 'form', to: 'step', kind: 'renders' },
    { id: 'render-home', from: 'step', to: 'home', kind: 'renders' },
    { id: 'render-pets', from: 'step', to: 'pets', kind: 'renders' },
    { id: 'choose', from: 'answers', to: 'applies', kind: 'calls' },
    { id: 'send', from: 'applies', to: 'rescue', kind: 'calls' },
  ],
  steps: [
    {
      id: 'blocked', title: 'Next with a field empty', caption: 'The height of the fence is empty. The browser checks the fields of this step’s form, and stops it. Nothing runs.',
      set: { step: { status: 'active', value: 'Your home' }, home: { status: 'active', value: 'fence: empty' }, answers: { value: 'house, garden' } },
      code: { sample: 'step-form.tsx', lines: [13, 13] },
    },
    {
      id: 'tick', title: 'An answer adds a step', caption: '“I have other pets” is ticked. `stepsFor` now gives four steps, and the current step keeps its name: still the home.',
      set: { home: { status: 'rendering', value: 'other pets' }, answers: { status: 'active', value: 'other pets' }, steps: { status: 'active', value: '4 steps' }, form: { status: 'rendering', value: 'home' }, step: { status: 'rendering' } },
      flow: ['answer', 'work-out', 'render', 'render-home'], code: form(13, 14), runs: ['AdoptionForm', 'StepForm', 'HomeFields'],
    },
    {
      id: 'next', title: 'Next', caption: 'The fields are right, so the form is sent, and the next step is the pets. A new key makes a new `StepForm`, so nothing of the old step is reused.',
      set: { form: { status: 'rendering', value: 'pets' }, step: { status: 'rendering', value: 'Your other pets' }, pets: { status: 'rendering' }, home: { status: 'skipped' } },
      flow: ['render', 'render-pets'], code: form(21, 24), runs: ['AdoptionForm', 'StepForm', 'PetFields'],
    },
    {
      id: 'focus', title: 'The focus moves', caption: 'The new `StepForm` gives the focus to its heading, so a screen reader says where the person is, and Tab starts from there.',
      set: { step: { status: 'active', value: 'heading focused' } },
      code: { sample: 'step-form.tsx', lines: [8, 10] },
    },
    {
      id: 'send', title: 'Only what applies', caption: 'Later the home becomes a flat. The fence is still in the `answers`, but `whatApplies` leaves it out, and the rescue never sees it.',
      set: { answers: { status: 'active', value: 'flat, fence 120' }, applies: { status: 'active', value: 'no fence' }, rescue: { status: 'active', value: 'flat' } },
      flow: ['choose', 'send'], code: { sample: 'rescue.ts', lines: [26, 35] },
    },
  ],
}

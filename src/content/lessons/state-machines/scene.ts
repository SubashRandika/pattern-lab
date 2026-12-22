import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'submit-film.tsx', lines: [from, to] as [number, number] })
const machine = (from: number, to: number) => ({ sample: 'submission.ts', lines: [from, to] as [number, number] })
const state = (id: string, label: string, at: [number, number], about: string) => ({ id, kind: 'state' as const, label, at, about })

export const scene: Scene = {
  nodes: [
    state('choosing', 'choosing', [0, 0], 'The start. It takes one event, `choose`, and refuses all others.'),
    state('uploading', 'uploading', [1.5, 0], 'The film is being sent. Its data: the film, how much is sent, where this upload started, and the try.'),
    state('checking', 'checking', [3, 0], 'The festival checks the film. It takes only `accepted`. Its data is the film, and nothing else.'),
    state('accepted', 'accepted', [4.5, 0], 'The end. It takes no event at all.'),
    state('failed', 'failed', [0.75, 1.3], 'The connection was lost. Its data has the error, which no other state has. It takes `retry`, three tries in all, and `cancel`.'),
    state('paused', 'paused', [2.25, 1.3], 'Nothing is sent. It takes `progress` for the part on its way, `resume` and `cancel`.'),
    { id: 'upload', kind: 'function', label: 'upload', shape: 'circle', at: [3.75, 1.4], about: 'The work of `uploading`. An effect starts it when the state begins, and stops it when the state ends.' },
    { id: 'page', kind: 'component', label: 'SubmitFilm', shape: 'frame', at: [0.75, 2.6], about: 'Sends the events, and shows a button for each event that the state takes.' },
    { id: 'line', kind: 'component', label: 'StatusLine', at: [2.25, 2.6], about: 'Shows the state: what is sent, or the error of `failed`.' },
  ],
  edges: [
    { id: 'choose', from: 'choosing', to: 'uploading', kind: 'event' },
    { id: 'cancel', from: 'uploading', to: 'choosing', kind: 'event' },
    { id: 'uploaded', from: 'uploading', to: 'checking', kind: 'event' },
    { id: 'accepted', from: 'checking', to: 'accepted', kind: 'event' },
    { id: 'fail', from: 'uploading', to: 'failed', kind: 'event' },
    { id: 'retry', from: 'failed', to: 'uploading', kind: 'event' },
    { id: 'pause', from: 'uploading', to: 'paused', kind: 'event' },
    { id: 'resume', from: 'paused', to: 'uploading', kind: 'event' },
    { id: 'start', from: 'uploading', to: 'upload', kind: 'calls' },
    { id: 'late', from: 'upload', to: 'paused', kind: 'event' },
    { id: 'show', from: 'page', to: 'line', kind: 'renders' },
  ],
  steps: [
    {
      id: 'choose', title: 'A film is chosen', caption: '`choosing` takes `choose`, and the state is `uploading`. A state has begun, so its effect starts `upload` from 0%.',
      set: { uploading: { status: 'active', value: '0%' }, upload: { status: 'active', value: 'from 0' }, page: { status: 'rendering' }, line: { status: 'rendering' } },
      flow: ['choose', 'start'], code: page(12, 19), runs: ['SubmitFilm', 'StatusLine'],
    },
    {
      id: 'progress', title: 'Reports arrive', caption: '`uploading` takes `progress`, and keeps its name. Only `sent` changes, so the effect does not run again.',
      set: { uploading: { status: 'active', value: '40%' }, upload: { status: 'active', value: 'sending' }, page: { status: 'rendering' }, line: { status: 'rendering' } },
      code: machine(24, 24), runs: ['SubmitFilm', 'StatusLine'],
    },
    {
      id: 'pause', title: 'Pause', caption: '`uploading` takes `pause`, and the state is `paused`. The state that started the upload has ended, so React stops it.',
      set: { uploading: { value: '' }, paused: { status: 'active', value: '40%' }, upload: { status: 'skipped', value: 'stopped' } },
      flow: ['pause'], code: machine(25, 25),
    },
    {
      id: 'late', title: 'A part on its way', caption: 'The part that was already on its way arrives. `paused` takes `progress`: the part counts, and the film stays paused.',
      set: { paused: { status: 'active', value: '50%' } },
      flow: ['late'], code: machine(33, 33),
    },
    {
      id: 'resume', title: 'Resume', caption: '`paused` takes `resume`. A new `uploading` begins at 50%, so the effect starts `upload` from there.',
      set: { paused: { value: '' }, uploading: { status: 'active', value: '50%' }, upload: { status: 'active', value: 'from 50' } },
      flow: ['resume', 'start'], code: machine(34, 34),
    },
    {
      id: 'fail', title: 'The connection is lost', caption: '`uploading` takes `fail`. `failed` has the error and the try, and the upload stops.',
      set: { uploading: { value: '' }, failed: { status: 'active', value: 'try 1 of 3' }, upload: { status: 'skipped', value: 'stopped' } },
      flow: ['fail'], code: machine(26, 26),
    },
    {
      id: 'retry', title: 'Try again', caption: '`failed` takes `retry` while there are tries left. The error belonged to `failed`, and is gone with it.',
      set: { failed: { value: '' }, uploading: { status: 'active', value: '50%' }, upload: { status: 'active', value: 'from 50' } },
      flow: ['retry', 'start'], code: machine(40, 40),
    },
    {
      id: 'refused', title: 'A refused event', caption: 'Cancel, and the part on its way reports. `choosing` refuses it, and `SubmitFilm` runs once, sees the same state and stops.',
      set: { uploading: { value: '' }, choosing: { status: 'active' }, upload: { status: 'skipped', value: 'stopped' }, page: { status: 'rendering' }, line: { status: 'skipped' } },
      flow: ['cancel'], code: machine(19, 21), runs: ['SubmitFilm'],
    },
  ],
}

import type { Scene } from '@/engines/viz/scene-schema'

const page = (from: number, to: number) => ({ sample: 'tonight-page.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const

export const scene: Scene = {
  nodes: [
    { id: 'html', kind: 'state', label: 'HTML', shape: 'ring', at: [0, 0], about: 'What the server sent. It can be read at once, but nothing in it reacts yet.' },
    { id: 'page', kind: 'component', label: 'TonightPage', shape: 'frame', at: [1.6, 0], about: 'React runs it in the browser and compares the result with the HTML.' },
    { id: 'countdown', kind: 'component', label: 'Countdown', shape: 'square', at: [3.2, 0], about: 'Outside Suspense, so it is hydrated together with the page.' },
    { id: 'map', kind: 'component', label: 'SkyMap', shape: 'triangle', at: [3.2, 1.2], about: 'In a Suspense of its own, so React hydrates it as a separate piece.' },
    { id: 'form', kind: 'component', label: 'BookingForm', shape: 'circle', at: [1.6, 2.4], about: 'In a Suspense of its own too. It comes last on the page.' },
    { id: 'visitor', kind: 'element', label: 'Visitor', at: [0, 2.4], about: 'Reads the page as soon as the HTML is there, and may click before React is ready.' },
  ],
  edges: [
    { id: 'compare', from: 'html', to: 'page', kind: 'props' },
    { id: 'to-countdown', from: 'page', to: 'countdown', kind: 'renders' },
    { id: 'to-map', from: 'page', to: 'map', kind: 'renders' },
    { id: 'to-form', from: 'page', to: 'form', kind: 'renders' },
    { id: 'click', from: 'visitor', to: 'form', kind: 'event' },
  ],
  steps: [
    {
      id: 'html', title: 'The HTML is there', caption: 'The visitor can read everything. No button works yet, because no code has run in the browser.',
      set: { html: { status: 'active', value: 'readable' }, countdown: { value: 'Opens tonight' }, map: { value: 'only HTML' }, form: { value: 'only HTML' } }, code: page(8, 17),
    },
    {
      id: 'page', title: 'The page first', caption: 'React runs `TonightPage` and `Countdown`, and keeps the `HTML`. The parts in `Suspense` wait.',
      set: { page: rendering, countdown: rendering }, flow: ['compare', 'to-countdown'], code: page(9, 10), runs: ['TonightPage', 'Countdown'],
    },
    {
      id: 'time', title: 'Now the real time', caption: 'The first render agreed with the server. So `Countdown` may now run again, with the clock of the browser.',
      set: { countdown: { ...rendering, value: 'In 3 hours' } }, code: { sample: 'countdown.tsx', lines: [15, 19] }, runs: ['Countdown'],
    },
    {
      id: 'click', title: 'An early click', caption: 'The visitor clicks in `BookingForm`. It is not its turn, but React moves it to the front and hydrates it at once.',
      set: { visitor: { status: 'active', value: 'One more' }, form: { ...rendering, value: 'Seats: 1' } }, flow: ['click', 'to-form'], code: page(14, 16), runs: ['BookingForm'],
    },
    {
      id: 'answer', title: 'The click counts', caption: 'The button works now, so the same click adds a seat. The visitor does not have to click again.',
      set: { form: { ...rendering, value: 'Seats: 2' } }, code: { sample: 'booking-form.tsx', lines: [6, 11] }, runs: ['BookingForm'],
    },
    {
      id: 'map', title: 'The rest', caption: 'Nobody is waiting for `SkyMap`, so it comes last. Without the click, it would have been before the form.',
      set: { map: { ...rendering, value: 'works' } }, flow: ['to-map'], code: page(11, 13), runs: ['SkyMap'],
    },
  ],
}

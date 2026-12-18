import { Profiler, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import type { Check } from '@/content/challenge'
import type * as Solution from './solution/photo-library'

type Photo = { id: number; title: string }
const photos: Photo[] = [
  { id: 1, title: 'Beach at dawn' }, { id: 2, title: 'Boat at dusk' }, { id: 3, title: 'Bench at dawn' }, { id: 4, title: 'Castle at dawn' },
]
const gridFor = (filter: string) => photos.filter((p) => p.title.toLowerCase().includes(filter)).map((p) => p.title).join('')

/** Keeps the browser busy, as drawing a large photo would. */
function drawFor(ms: number) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // busy
  }
}

/** Each photo takes 40 ms to draw, so a whole grid takes long enough to notice. */
function SlowTile({ photo }: { photo: Photo }) {
  drawFor(40)
  return <li>{photo.title}</li>
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Transitions are about what React does between tasks, which act hides: the checks render as a browser does. */
async function inABrowser(createPhotoLibrary: typeof Solution.createPhotoLibrary, test: (page: Page) => Promise<void>) {
  const flag = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  const before = flag.IS_REACT_ACT_ENVIRONMENT
  flag.IS_REACT_ACT_ENVIRONMENT = false
  const PhotoLibrary = createPhotoLibrary(photos, SlowTile) as ComponentType
  const host = document.body.appendChild(document.createElement('div'))
  const commits: string[] = []
  const grid = () => host.querySelector('[aria-label="Photos"]')
  const root = createRoot(host)
  root.render(<Profiler id="check" onRender={() => commits.push(grid()?.textContent ?? '')}><PhotoLibrary /></Profiler>)
  try {
    await wait(400)
    commits.length = 0
    const field = () => host.querySelector('input')!
    await test({
      host, commits, grid, field,
      type(value) {
        const start = performance.now()
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(field(), value)
        field().dispatchEvent(new Event('input', { bubbles: true }))
        return performance.now() - start
      },
    })
    await wait(400)
  } finally {
    root.unmount()
    host.remove()
    flag.IS_REACT_ACT_ENVIRONMENT = before
  }
}
type Page = { host: HTMLElement; commits: string[]; grid: () => Element | null; field: () => HTMLInputElement; type: (value: string) => number }

export default function checks({ createPhotoLibrary }: typeof Solution): Check[] {
  return [
    {
      name: 'Each letter appears in the field at once',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        page.type('b')
        expect(page.field().value === 'b', 'After typing “b”, the field still shows what it showed before. The field’s own value must be urgent: set it outside startTransition.')
      }),
    },
    {
      name: 'The field does not wait for the grid',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        const busy = page.type('b')
        expect(busy < 60, `The key kept the browser busy for ${Math.round(busy)} ms, while the grid was drawn. Set the grid’s filter in a transition, and wrap the grid in memo, so that the urgent render does not draw it.`)
      }),
    },
    {
      name: 'Shows the photos for the last filter',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        page.type('castle')
        await wait(500)
        expect(page.grid()?.textContent === gridFor('castle'), 'After typing “castle”, the grid should show “Castle at dawn” only.')
      }),
    },
    {
      name: 'A newer letter drops the grid for the last one',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        page.type('b')
        await new Promise<void>((resolve) => setTimeout(() => { page.type('be'); resolve() }, 0))
        await wait(600)
        expect(!page.commits.includes(gridFor('b')), 'The grid for “b” was drawn and shown, although “be” was typed before it was done. In a transition, React drops the work for “b” and goes on with “be”.')
        expect(page.grid()?.textContent === gridFor('be'), 'After typing “be”, the grid should show the photos that match “be”.')
      }),
    },
    {
      name: 'Says that the photos are being updated',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        page.type('b')
        const status = page.host.querySelector('[role="status"]')?.textContent ?? ''
        expect(/updat/i.test(status), 'While the grid is behind, an element with role="status" should say so, such as “Updating the photos…”. Use isPending.')
      }),
    },
    {
      name: 'Keeps the old photos on screen while it updates',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        page.type('b')
        expect(page.grid() !== null, 'While the grid was behind, the photos disappeared. Keep the old grid on screen, and dim it instead.')
      }),
    },
    {
      name: 'Marks the grid as busy while it updates',
      run: ({ expect }) => inABrowser(createPhotoLibrary, async (page) => {
        page.type('b')
        const busy = page.host.querySelector('[aria-busy="true"]')
        expect(!!busy && !!page.grid() && busy.contains(page.grid()), 'While the grid is behind, put it inside an element with aria-busy="true", so that screen readers know it is changing.')
      }),
    },
  ]
}

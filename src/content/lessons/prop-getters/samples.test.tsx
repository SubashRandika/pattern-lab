import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { useTooltip as useBasicTooltip } from './samples/getter-1'
import { RotateButton as AfterRight } from './samples/mistake-after-right'
import { RotateButton as AfterWrong } from './samples/mistake-after-wrong'
import { ExposureButton as CopiesRight } from './samples/mistake-copies-right'
import { ExposureButton as CopiesWrong } from './samples/mistake-copies-wrong'
import { BlurButton as DescribeRight } from './samples/mistake-describe-right'
import { BlurButton as DescribeWrong } from './samples/mistake-describe-wrong'
import { FlipButton as KeptRight } from './samples/mistake-kept-right'
import { FlipButton as KeptWrong } from './samples/mistake-kept-wrong'
import { SharpenButton as MergeRight } from './samples/mistake-merge-right'
import { SharpenButton as MergeWrong } from './samples/mistake-merge-wrong'
import { Toolbar as TogetherRight } from './samples/mistake-together-right'
import { Toolbar as TogetherWrong } from './samples/mistake-together-wrong'
import { ZoomButton } from './samples/question-order'
import { CropButton as Recap } from './samples/recap'
import { CropButton as First } from './samples/tooltip-1'
import { CropButton as Second } from './samples/tooltip-2'
import { CropButton as Third } from './samples/tooltip-3'
import { HelpLink } from './samples/typed-tooltip'
import { PhotoDrop } from './samples/use-dropzone'
import { callAll, joinIds } from './samples/use-tooltip'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
afterEach(() => { vi.restoreAllMocks() })

const tip = () => screen.queryByRole('tooltip')?.textContent ?? 'none'
const help = 'Drag the corners, then press Enter'

describe('the problem', () => {
  test('1: a set of props opens the tooltip with the mouse and the keyboard', async () => {
    const user = userEvent.setup()
    render(<First />)
    const button = screen.getByRole('button', { name: 'Crop' })
    expect(button).toHaveAccessibleDescription('Cut off the edges of the photo')
    await user.hover(button)
    expect(tip()).toBe('Cut off the edges of the photo')
    await user.unhover(button)
    await user.tab()
    expect(tip()).toBe('Cut off the edges of the photo')
  })

  test('2: the page’s own props come after, so the keyboard and the screen reader lose the tooltip', async () => {
    const user = userEvent.setup()
    render(<Second />)
    const button = screen.getByRole('button', { name: 'Crop' })
    await user.tab()
    expect(screen.getByText(help)).toBeInTheDocument()
    expect(tip()).toBe('none')
    expect(button).toHaveAccessibleDescription('Shortcut: C')
    await user.hover(button)
    expect(tip()).toBe('Cut off the edges of the photo')
  })

  test('3: options for each wish make it work again, one option at a time', async () => {
    const user = userEvent.setup()
    render(<Third />)
    await user.tab()
    expect(screen.getByText(help)).toBeInTheDocument()
    expect(tip()).toBe('Cut off the edges of the photo')
    expect(screen.getByRole('button', { name: 'Crop' })).toHaveAccessibleDescription('Shortcut: C Cut off the edges of the photo')
  })
})

describe('getters', () => {
  test('the first getter calls both handlers, and still replaces the page’s description', async () => {
    const calls: string[] = []
    function Rotate() {
      const { getTriggerProps, tooltipProps } = useBasicTooltip()
      return <><button {...getTriggerProps({ onFocus: () => calls.push('page'), 'aria-describedby': 'rotate-key' })}>Rotate</button><span {...tooltipProps}>Turn it</span><span id="rotate-key" hidden>Shortcut: R</span></>
    }
    const user = userEvent.setup()
    render(<Rotate />)
    await user.tab()
    expect(calls).toEqual(['page'])
    expect(tip()).toBe('Turn it')
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Turn it')
  })

  test('callAll runs the page’s handler first, and leaves out its own when the page says no', () => {
    const calls: string[] = []
    const merged = callAll((event: { defaultPrevented: boolean }) => { calls.push('page'); event.defaultPrevented = calls.length > 1 }, () => calls.push('own'))
    merged({ defaultPrevented: false })
    merged({ defaultPrevented: false })
    expect(calls).toEqual(['page', 'own', 'page'])
    expect(callAll(undefined, () => calls.push('alone'))({ defaultPrevented: false })).toBeUndefined()
    expect(calls.at(-1)).toBe('alone')
  })

  test('ids are joined, and missing ones left out', () => {
    expect(joinIds('crop-key', ':r1:')).toBe('crop-key :r1:')
    expect(joinIds(undefined, ':r1:')).toBe(':r1:')
    expect(joinIds(undefined, undefined)).toBeUndefined()
  })

  test('the page’s preventDefault keeps the tooltip closed on focus, which the browser itself cannot cancel', async () => {
    const log: string[] = []
    const user = userEvent.setup()
    render(<ZoomButton log={(line) => log.push(line)} />)
    await user.tab()
    expect(log).toEqual(['page'])
    expect(tip()).toBe('none')
    await user.hover(screen.getByRole('button'))
    expect(tip()).toBe('Make the photo bigger')
  })

  test('with the element’s type, the page’s handler knows it is a link', async () => {
    const user = userEvent.setup()
    render(<HelpLink />)
    await user.tab()
    expect(screen.getByText('/help/crop')).toBeInTheDocument()
    expect(tip()).toBe('How cropping works')
  })

  test('the recap calls the page and opens the tooltip', async () => {
    const onFocus = vi.fn()
    const user = userEvent.setup()
    render(<Recap onFocus={onFocus} />)
    await user.tab()
    expect(onFocus).toHaveBeenCalledOnce()
    expect(tip()).toBe('Cut off the edges')
  })
})

describe('a drop zone', () => {
  test('a click, Enter and Space open the file picker, and the page’s click is called too', async () => {
    const picker = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<PhotoDrop onFiles={() => {}} />)
    const zone = screen.getByRole('button', { name: 'Add photos' })
    expect(zone).toHaveClass('drop')
    await user.click(zone)
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(picker).toHaveBeenCalledTimes(3)
    const input = document.querySelector('input[type="file"]')!
    expect(input).toHaveAttribute('accept', 'image/*')
    expect(input).toHaveAttribute('multiple')
  })

  test('dropping files hands them to the page, and dragging over says so', () => {
    const got: string[] = []
    render(<PhotoDrop onFiles={(files) => got.push(...files.map((f) => f.name))} />)
    const zone = screen.getByRole('button', { name: 'Add photos' })
    fireEvent.dragOver(zone)
    expect(zone).toHaveTextContent('Let go to add them')
    const photo = new File(['x'], 'kitchen.jpg', { type: 'image/jpeg' })
    fireEvent.drop(zone, { dataTransfer: { files: [photo] } })
    expect(got).toEqual(['kitchen.jpg'])
    expect(zone).toHaveTextContent('Drop photos here, or choose them')
  })

  test('choosing in the picker hands the files over as well', async () => {
    const got: string[] = []
    const user = userEvent.setup()
    render(<PhotoDrop onFiles={(files) => got.push(...files.map((f) => f.name))} />)
    await user.upload(document.querySelector<HTMLInputElement>('input[type="file"]')!, new File(['x'], 'garden.png', { type: 'image/png' }))
    expect(got).toEqual(['garden.png'])
  })
})

describe('mistakes', () => {
  test('spreading the page’s onFocus after the getter keeps the tooltip shut on focus', async () => {
    for (const [Rotate, shown] of [[AfterWrong, 'none'], [AfterRight, 'Turn the photo by 90°']] as const) {
      const user = userEvent.setup()
      const { unmount } = render(<Rotate />)
      await user.tab()
      expect(screen.getByText('Press R to turn it')).toBeInTheDocument()
      expect(tip()).toBe(shown)
      unmount()
    }
  })

  test('props kept from the first render never show the tooltip', async () => {
    for (const [Flip, shown] of [[KeptWrong, 'none'], [KeptRight, 'Mirror the photo']] as const) {
      const user = userEvent.setup()
      const { unmount } = render(<Flip />)
      await user.hover(screen.getByRole('button'))
      expect(tip()).toBe(shown)
      unmount()
    }
  })

  test('joining every text joins the ids too, and the description points at nothing', () => {
    for (const [Sharpen, description] of [[MergeWrong, ''], [MergeRight, 'Make the edges clearer']] as const) {
      const { unmount } = render(<Sharpen />)
      expect(screen.getByRole('button')).toHaveAccessibleDescription(description)
      unmount()
    }
    render(<MergeWrong />)
    expect(screen.getByText('Make the edges clearer').id).toMatch(/ sharpen-tip$/)
  })

  test('three tooltips in one component run the whole toolbar; in their own, only one button', async () => {
    for (const [Toolbar, runs] of [[TogetherWrong, ['Toolbar', 'Canvas']], [TogetherRight, ['ToolButton']]] as const) {
      const user = userEvent.setup()
      const { unmount } = render(<Toolbar />)
      takeRuns()
      await user.hover(screen.getByRole('button', { name: 'Rotate' }))
      expect(takeRuns()).toEqual(runs)
      expect(tip()).toBe('Turn it by 90°')
      unmount()
    }
  })

  test('a description that replaces the tooltip’s leaves screen readers with the shortcut only', () => {
    for (const [Blur, description] of [[DescribeWrong, 'Shortcut: B'], [DescribeRight, 'Shortcut: B Soften the whole photo']] as const) {
      const { unmount } = render(<Blur />)
      expect(screen.getByRole('button')).toHaveAccessibleDescription(description)
      unmount()
    }
  })

  test('one copy that forgets the page’s onBlur leaves the help on the screen', async () => {
    for (const [Exposure, after] of [[CopiesWrong, 'Arrow keys: lighter or darker'], [CopiesRight, '']] as const) {
      const user = userEvent.setup()
      const { unmount } = render(<Exposure />)
      await user.tab()
      expect(screen.getByRole('paragraph')).toHaveTextContent('Arrow keys: lighter or darker')
      await user.tab()
      expect(screen.getByRole('paragraph').textContent).toBe(after)
      expect(tip()).toBe('none')
      unmount()
    }
  })
})

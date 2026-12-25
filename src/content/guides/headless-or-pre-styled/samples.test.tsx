import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import type { ReactElement } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { AgeCheck as Plain } from './samples/age-check'
import { AgeCheck as Headless } from './samples/headless'
import { LabelDialog } from './samples/label-dialog'
import { AgeCheck as PreStyled } from './samples/pre-styled'

type AgeCheck = (props: { onLeave: () => void }) => ReactElement

/** The page of the beginning, with the shop's own dialog in place of the library's. */
async function dressedPage(): Promise<AgeCheck> {
  vi.resetModules()
  vi.doMock('./samples/ready-ui', () => ({ ConfirmDialog: LabelDialog }))
  return (await import('./samples/age-check')).AgeCheck
}
afterEach(() => { vi.doUnmock('./samples/ready-ui') })

const dialog = () => screen.getByRole('alertdialog', { name: 'Are you 18 or older?' })
const button = (name: string) => screen.getByRole('button', { name })

describe.each<[string, () => AgeCheck | Promise<AgeCheck>]>([
  ['the finished dialog', () => Plain], ['the finished dialog, overruled', () => PreStyled],
  ['the headless dialog', () => Headless], ['the shop’s own dialog, in the same page', dressedPage],
])('%s', (_, load) => {
  test('has its role, name and text, and takes the focus', async () => {
    const Page = await load()
    render(<Page onLeave={() => {}} />)
    expect(dialog()).toHaveAccessibleDescription('We sell beer, so we have to ask.')
    await waitFor(() => expect(button('No')).toHaveFocus())
  })

  test('stays when Escape is pressed, and goes with Yes', async () => {
    const Page = await load(), onLeave = vi.fn()
    render(<Page onLeave={onLeave} />)
    fireEvent.keyDown(button('No'), { key: 'Escape' })
    expect(dialog()).toBeInTheDocument()
    fireEvent.click(button('No'))
    expect(onLeave).toHaveBeenCalledOnce()
    fireEvent.click(button('Yes, come in'))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })
})

test('settings change the colour and the corners, and the rest has to be overruled', () => {
  const { unmount } = render(<Plain onLeave={() => {}} />)
  const buttons = () => button('No').parentElement!
  expect(getComputedStyle(dialog()).overflow).toBe('hidden')
  expect(getComputedStyle(buttons()).flexDirection).toBe('row')
  expect(dialog().style.getPropertyValue('--rd-corners')).toBe('12px')
  unmount()
  render(<PreStyled onLeave={() => {}} />)
  expect(dialog().style.getPropertyValue('--rd-accent')).toBe('#8a3b12')
  expect(dialog().style.getPropertyValue('--rd-corners')).toBe('0px')
  expect(getComputedStyle(dialog()).overflow).toBe('visible')
  expect(getComputedStyle(buttons()).flexDirection).toBe('column')
})

test('the headless dialog brings no look: every class and every style on it is ours, but for one', () => {
  render(<Headless onLeave={() => {}} />)
  const all = [dialog(), ...dialog().querySelectorAll<HTMLElement>('*')]
  const classes = new Set(all.flatMap((e) => [...e.classList]))
  expect([...classes].sort()).toEqual(['button', 'crown-cap', 'full', 'label', 'label-text', 'label-title'])
  // Radix switches the pointer on again inside the dialog, because it is off behind it.
  expect(all.flatMap((e) => [...e.style])).toEqual(['pointer-events'])
})

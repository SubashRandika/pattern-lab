import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { FileMenu as WithBoth } from './samples/menu-both'
import { MenuItem, ProjectMenu as WithParts } from './samples/menu-compound'
import { FileMenu as WithData, Menu as DataMenu } from './samples/menu-config'
import { ProjectMenu as WithProps } from './samples/menu-request'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const press = (name: string | RegExp) => userEvent.click(screen.getByRole('button', { name }))

describe.each([['data', WithData], ['data on top of parts', WithBoth]])('the file menu, from %s', (_, FileMenu) => {
  test('opens, runs an action and closes', async () => {
    const copy = vi.fn()
    render(<FileMenu onCopy={copy} onDelete={() => {}} />)
    expect(screen.queryByRole('button', { name: 'Copy' })).toBeNull()
    await press('File')
    await press('Copy')
    expect(copy).toHaveBeenCalledOnce()
    expect(screen.queryByRole('button', { name: 'Copy' })).toBeNull()
  })
})

test.each([['extra props', WithProps], ['parts', WithParts]])('the project menu shows the link, the line and the hint, with %s', async (_, ProjectMenu) => {
  const archive = vi.fn()
  render(<ProjectMenu onArchive={archive} />)
  await press('Project')
  expect(screen.getByRole('link', { name: 'Open the website' })).toBeVisible()
  expect(screen.getByRole('separator')).toBeVisible()
  expect(screen.getByText('You can undo this')).toBeVisible()
  await press(/^Archive/)
  expect(archive).toHaveBeenCalledOnce()
})
test('a part outside Menu fails with a clear message', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => render(<MenuItem onSelect={() => {}}>Alone</MenuItem>)).toThrow('must be inside Menu')
})
test('what runs when a menu opens is as the guide says', async () => {
  const { unmount } = render(<DataMenu label="File" actions={[]} />)
  takeRuns()
  await press('File')
  expect(takeRuns()).toEqual(['Menu'])
  unmount()
  render(<WithParts onArchive={() => {}} />)
  takeRuns()
  await press('Project')
  expect(takeRuns()).toEqual(['Menu', 'MenuButton', 'MenuList', 'MenuItem'])
})

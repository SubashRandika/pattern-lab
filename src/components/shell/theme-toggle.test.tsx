import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { themeScript } from './theme-script'
import { ThemeToggle } from './theme-toggle'

afterEach(() => {
  delete document.documentElement.dataset.theme
  localStorage.clear()
})

test('switches theme, remembers it and updates its label', async () => {
  render(<ThemeToggle />)
  await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  expect(localStorage.getItem('pl-theme')).toBe('light')
  expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible()
})
test('still switches when storage is blocked', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  render(<ThemeToggle />)
  await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
})
test('the startup script restores a saved theme', () => {
  localStorage.setItem('pl-theme', 'light')
  new Function(themeScript)()
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
})
test('the startup script ignores an unknown saved value', () => {
  localStorage.setItem('pl-theme', 'purple')
  new Function(themeScript)()
  expect(document.documentElement).not.toHaveAttribute('data-theme')
})

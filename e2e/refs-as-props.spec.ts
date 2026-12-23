import { expect, test } from '@playwright/test'
import { openPlayground, preview } from './playground-helpers'

// Where the cursor goes after a click, a real browser shows best.

test('in the playground, Check and Clear both bring the cursor back into the answer', async ({ page }) => {
  await openPlayground(page, 'refs-as-props')
  const app = preview(page)
  const answer = app.getByRole('textbox', { name: '“cat” in Spanish' })
  await answer.fill('perro')
  await app.getByRole('button', { name: 'Check' }).click()
  await expect(app.getByRole('status')).toHaveText('Not quite. Try again.')
  await expect(answer).toBeFocused()
  await app.getByRole('button', { name: 'Clear' }).click()
  await expect(answer).toHaveValue('')
  await expect(answer).toBeFocused()
  await answer.fill('gato')
  await app.getByRole('button', { name: 'Check' }).click()
  await expect(app.getByRole('status')).toHaveText('Right!')
  await expect(app.getByRole('textbox', { name: '“house” in Spanish' })).toBeFocused()
})

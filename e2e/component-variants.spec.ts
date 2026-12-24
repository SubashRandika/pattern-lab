import { expect, test } from '@playwright/test'
import { samplePage } from './sample-helpers'

const samples = 'src/content/lessons/component-variants/samples'
const show = (file: string) => samplePage(samples, `
  import { createRoot } from 'react-dom/client'
  import { Page } from './${file}'
  createRoot(document.getElementById('root')).render(<Page />)
`)

test('a class of the page loses to a later rule, and wins against a rule in a layer', async ({ page }) => {
  await page.setContent(await show('mistake-order-wrong'))
  await expect(page.getByRole('button')).toHaveCSS('border-radius', '4px')
  await page.setContent(await show('mistake-order-right'))
  await expect(page.getByRole('button')).toHaveCSS('border-radius', '99px')
})

test('the order in className changes nothing', async ({ page }) => {
  await page.setContent(await show('question-order'))
  for (const machine of ['Machine 1', 'Machine 2']) await expect(page.getByText(machine)).toHaveCSS('color', 'rgb(255, 0, 0)')
})

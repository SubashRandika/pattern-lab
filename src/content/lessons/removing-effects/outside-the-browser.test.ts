// @vitest-environment node
import { ESLint } from 'eslint'
import { expect, test } from 'vitest'

const folder = 'src/content/lessons/removing-effects/samples'

test('the lint rule reports state set in an effect, and not a call to a function from props', async () => {
  // The discover samples are wrong on purpose, so the project switches the rule off for them. Here it is on again.
  const eslint = new ESLint({ overrideConfig: { rules: { 'react-hooks/set-state-in-effect': 'error' } } })
  const [result] = await eslint.lintFiles([`${folder}/workout-2.tsx`])
  const reported = result!.messages.filter((m) => m.ruleId === 'react-hooks/set-state-in-effect').map((m) => m.line)
  expect(reported).toEqual([14, 20])
  const [fixed] = await eslint.lintFiles([`${folder}/workout.tsx`])
  expect(fixed!.messages).toEqual([])
}, 60_000)

test('on the server there is no window, and the start of the app waits for the browser', async () => {
  expect(typeof window).toBe('undefined')
  const { starts } = await import('./samples/reports')
  await import('./samples/app-start')
  expect(starts).toEqual([])
})

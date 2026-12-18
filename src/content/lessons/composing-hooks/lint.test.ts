// @vitest-environment node
import { readFileSync } from 'node:fs'
import { ESLint } from 'eslint'
import { expect, test } from 'vitest'

const folder = 'src/content/lessons/composing-hooks/samples'
const eslint = new ESLint()
const messages = async (code: string, file: string) => (await eslint.lintText(code, { filePath: `${folder}/${file}` }))[0]!.messages.map((m) => m.message)

test('the lint rule wants save in the list, unless the hook reads it as an event', async () => {
  const plain = readFileSync(`${folder}/use-autosave.ts`, 'utf8')
  expect(await messages(plain, 'use-autosave.ts')).toEqual([])
  const withoutSave = plain.replace('[value, saved, save, delay]', '[value, saved, delay]')
  expect((await messages(withoutSave, 'use-autosave.ts')).join()).toContain("missing dependency: 'save'")
  expect(await messages(readFileSync(`${folder}/use-autosave-event.ts`, 'utf8'), 'use-autosave-event.ts')).toEqual([])
}, 60_000)

test('a function from useEffectEvent must not be in the list', async () => {
  const code = readFileSync(`${folder}/use-autosave-event.ts`, 'utf8').replace('[value, saved, delay]', '[value, saved, delay, send]')
  expect(await messages(code, 'use-autosave-event.ts')).toEqual(['Functions returned from `useEffectEvent` must not be included in the dependency array. Remove `send` from the list.'])
}, 60_000)

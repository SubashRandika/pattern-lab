import { expect, test } from 'vitest'
import { parseInline } from './inline'

test.each([
  ['plain text', [{ kind: 'text', text: 'plain text' }]],
  ['use `useState` here', [{ kind: 'text', text: 'use ' }, { kind: 'code', text: 'useState' }, { kind: 'text', text: ' here' }]],
  ['a **bold** word', [{ kind: 'text', text: 'a ' }, { kind: 'strong', text: 'bold' }, { kind: 'text', text: ' word' }]],
  ['`a ** b` stays code', [{ kind: 'code', text: 'a ** b' }, { kind: 'text', text: ' stays code' }]],
  ['an unclosed ` mark', [{ kind: 'text', text: 'an unclosed ` mark' }]],
])('%s', (source, parts) => expect(parseInline(source)).toEqual(parts))

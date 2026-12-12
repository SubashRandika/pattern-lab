import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'
import GlobalError from './global-error'

test('the page for a failure of the whole app explains itself and needs no styles from the app', () => {
  const html = renderToString(<GlobalError error={new Error('x')} retry={() => {}} />)
  expect(html).toContain('<html lang="en">')
  expect(html).toContain('Your saved progress is not affected')
  expect(html).toContain('Try again')
  expect(html).not.toContain('class=')
})

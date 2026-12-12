import { describe, expect, test } from 'vitest'
import { brokenBy, shorten, validContent } from '@/test/content-fixture'
import { validateContent } from './validate'

const errors = (content: unknown, files = () => 'export function App() {}\nline 2\nline 3') => validateContent(content, files)

test('accepts complete, consistent content', () => expect(errors(validContent())).toEqual([]))
test('accepts a short lesson', () => expect(errors(brokenBy(shorten))).toEqual([]))
test('accepts a short lesson with one extra section', () => expect(errors(brokenBy((c) => {
  const { playground } = c.lessons[0]
  shorten(c)
  c.lessons[0].playground = playground
  c.topics[0].sections.splice(3, 0, 'playground')
}))).toEqual([]))

describe('lists a readable problem for', () => {
  test.each<[string, RegExp, (c: ReturnType<typeof validContent>) => void]>([
    ['a missing title', /topics.*0.*title/, (c) => { c.topics[0].title = '' }],
    ['a section the lesson does not have', /lists the section "challenge".*does not have/, (c) => { delete c.lessons[0].challenge }],
    ['a section the topic does not mention', /does not list the section "challenge"/, (c) => { c.topics[0].sections.pop() }],
    ['sections in another order', /must be in this order/, (c) => { c.topics[0].sections.reverse() }],
    ['a short lesson without its mistakes', /lessons.*mistakes/, (c) => { shorten(c); delete c.lessons[0].mistakes }],
    ['a lesson with no recap', /lessons.*recap/, (c) => { delete c.lessons[0].recap }],
    ['three secondary classifications', /topics.*secondary/, (c) => { c.topics[0].secondary = ['react-api', 'architecture', 'logic-reuse'] }],
    ['one classification twice', /"component-pattern" is both/, (c) => { c.topics[0].secondary = ['component-pattern'] }],
    ['a review date that does not exist', /reviewed.*must be a day/, (c) => { c.topics[0].reviewed = '2026-02-30' }],
    ['an unknown difficulty', /difficulty/, (c) => { c.topics[0].difficulty = 'impossible' }],
    ['a duplicate topic id', /"one".*more than once/, (c) => { c.topics[1].id = 'one' }],
    ['a duplicate slug', /"one".*more than once/, (c) => { c.topics[1].slug = 'one' }],
    ['an alias that matches another title', /"two".*more than once/, (c) => { c.topics[0].aliases = ['Two'] }],
    ['a related topic that does not exist', /one.*"ghost"/, (c) => { c.topics[0].related = ['ghost'] }],
    ['a path to a lesson that does not exist', /path.*"ghost"/, (c) => { c.paths[0].lessons.push('ghost') }],
    ['a lesson with no topic', /"ghost".*no topic/, (c) => { c.lessons[0].id = 'ghost' }],
    ['a missing lesson section', /lessons.*concept/, (c) => { delete c.lessons[0].concept }],
    ['too few questions', /assessment/, (c) => { c.lessons[0].assessment.length = 2 }],
    ['a question with no right answer', /q1.*exactly one/, (c) => { c.lessons[0].assessment[0].options[0].correct = false }],
    ['a question with two right answers', /q1.*exactly one/, (c) => { c.lessons[0].assessment[0].options[1].correct = true }],
    ['an answer without an explanation', /because/, (c) => { c.lessons[0].assessment[0].options[0].because = '' }],
    ['a question about no objective', /q1.*objective/, (c) => { c.lessons[0].assessment[0].objective = 9 }],
    ['repeated question ids', /"q1".*more than once/, (c) => { c.lessons[0].assessment[1].id = 'q1' }],
    ['too few question formats', /formats/, (c) => { c.lessons[0].assessment.forEach((q: { kind: string }) => { if (['identify', 'scenario', 'predict'].includes(q.kind)) q.kind = 'single' }) }],
    ['a bug on a line the sample does not have', /line 40/, (c) => { c.lessons[0].assessment[5].line = 40 }],
    ['a challenge about no objective', /challenge.*objective/, (c) => { c.lessons[0].challenge.objective = 9 }],
    ['a challenge with no file to change', /starter files have no part\.tsx/, (c) => { c.lessons[0].challenge.starter = ['starter/app.tsx'] }],
    ['a challenge with no page to preview', /starter files have no app\.tsx/, (c) => { c.lessons[0].challenge.starter = ['starter/part.tsx'] }],
    ['fewer than three hints', /hints/, (c) => { c.lessons[0].challenge.hints = ['one'] }],
    ['an edge to a node that does not exist', /edge "e".*"ghost"/, (c) => { c.lessons[0].scene.edges[0].to = 'ghost' }],
    ['a step that changes a node that does not exist', /step "s".*"ghost"/, (c) => { c.lessons[0].scene.steps[0].set = { ghost: { status: 'active' } } }],
    ['a step that uses an edge that does not exist', /step "s".*"ghost"/, (c) => { c.lessons[0].scene.steps[0].flow = ['ghost'] }],
    ['a visualization that highlights code past the end of a file', /one.*line 90/, (c) => { c.lessons[0].scene.steps[0].code = { sample: 'basic.tsx', lines: [80, 90] } }],
    ['highlighted lines that run backwards', /one.*line 3 to 1/, (c) => { c.lessons[0].scene.steps[0].code = { sample: 'basic.tsx', lines: [3, 1] } }],
    ['one name for two shapes', /"A".*more than once/, (c) => { c.lessons[0].cast.ring.push('A') }],
    ['a shape nobody in the cast has', /node "a".*circle.*not in the cast/, (c) => { c.lessons[0].scene.nodes[0].shape = 'circle' }],
    ['a node whose name does not belong to its shape', /node "a".*no ring called "A"/, (c) => { c.lessons[0].scene.nodes[0].shape = 'ring' }],
    ['an unknown shape', /cast/, (c) => { c.lessons[0].cast.hexagon = ['X'] }],
    ['a topic with no picture', /figure/, (c) => { c.topics[0].figure = [] }],
    ['a playground component the entry does not export', /does not export Missing/, (c) => { c.lessons[0].playground.component = 'Missing' }],
    ['a playground entry that is not one of its files', /playground.*entry/, (c) => { c.lessons[0].playground.entry = 'ghost.tsx' }],
    ['a guide with the id of a lesson', /"one".*more than once/, (c) => { c.guides[0].id = 'one' }],
    ['a guide about a lesson that does not exist', /guide a-or-b.*"ghost"/, (c) => { c.guides[0].approaches[0].lesson = 'ghost' }],
    ['a guide that links to no lesson', /guide a-or-b.*no approach names/, (c) => { delete c.guides[0].approaches[0].lesson }],
    ['a difference with a value missing', /"Speed".*one value for each/, (c) => { c.guides[0].differences[0].values.pop() }],
    ['an answer that leads nowhere', /"first" leads to "ghost"/, (c) => { c.guides[0].decide[0].answers[1].to = 'ghost' }],
    ['questions that never end', /in circles at "first"/, (c) => { c.guides[0].decide[1].answers[1] = { text: 'No', to: 'first' } }],
    ['a question nobody is asked', /no answer leads to.*"second"/, (c) => { c.guides[0].decide[0].answers[1] = { text: 'Yes', choose: 'B', because: 'So.', approaches: ['B'] } }],
    ['an approach that is never the answer', /no answer chooses "B"/, (c) => { c.guides[0].decide[1].answers[0].approaches = ['A'] }],
    ['a choice that is not an approach', /chooses "C"/, (c) => { c.guides[0].decide[1].answers[0].approaches = ['B', 'C'] }],
    ['a reference that is not a web address', /references/, (c) => { c.lessons[0].references[0].url = 'react docs' }],
  ])('%s', (_, message, change) => {
    const found = errors(brokenBy(change))
    expect(found.join('\n')).toMatch(message)
  })

  test('a guide’s sample that does not exist', () => {
    expect(validateContent(validContent(), (id) => (id === 'a-or-b' ? null : 'export function App() {}\n\n')).join('\n')).toMatch(/guide a-or-b.*a\.tsx/)
  })
  test('a sample file that does not exist', () => {
    expect(validateContent(validContent(), (_, file) => (file === 'basic.tsx' ? null : 'code')).join('\n')).toMatch(/one.*basic\.tsx/)
  })
})

test('lists every problem at once', () => {
  expect(errors(brokenBy((c) => { c.topics[0].related = ['ghost']; c.paths[0].lessons.push('phantom') }))).toHaveLength(2)
})

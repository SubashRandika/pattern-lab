import type { Check, CheckTools } from '@/content/challenge'
import type * as Parts from './solution/quiz'

const questions = (): Parts.Question[] => [
  { id: 'q1', text: 'Which is the largest planet?', options: ['Mars', 'Jupiter', 'Venus'], right: 'Jupiter' },
  { id: 'q2', text: 'How many legs does a spider have?', options: ['6', '8', '10'], right: '8' },
  { id: 'q3', text: 'What is frozen water called?', options: ['Steam', 'Ice', 'Fog'], right: 'Ice' },
]

/** Freezes an object and everything inside it, so that changing any of it throws an error. */
function frozen<T>(value: T): T {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(frozen)
    Object.freeze(value)
  }
  return value
}

export default function checks({ Quiz, quizReducer, createQuiz }: typeof Parts): Check[] {
  type Tools = Pick<CheckTools, 'user' | 'screen'>
  const choose = ({ user, screen }: Tools, option: string) => user.click(screen.getByRole('radio', { name: option }))
  const press = ({ user, screen }: Tools, name: string) => user.click(screen.getByRole('button', { name }))
  const show = (render: CheckTools['render']) => render(<Quiz questions={questions()} />)

  return [
    {
      name: 'Goes on after an answer',
      async run({ render, shown, expect, ...tools }) {
        show(render)
        await choose(tools, 'Jupiter')
        await press(tools, 'Next')
        expect(shown('Question 2 of 3'), 'After answering and pressing Next, the quiz should show “Question 2 of 3”.')
      },
    },
    {
      name: 'Waits for an answer',
      async run({ render, shown, expect, ...tools }) {
        show(render)
        await press(tools, 'Next')
        expect(shown('Question 1 of 3'), 'Next was pressed before any answer. The quiz should stay on question 1.')
      },
    },
    {
      name: 'Keeps the answers when going back',
      async run({ render, screen, expect, ...tools }) {
        show(render)
        await choose({ screen, ...tools }, 'Jupiter')
        await press({ screen, ...tools }, 'Next')
        await press({ screen, ...tools }, 'Back')
        expect((screen.getByRole('radio', { name: 'Jupiter' }) as HTMLInputElement).checked, 'Jupiter was the answer to question 1. After going back, it should still be chosen.')
      },
    },
    {
      name: 'Counts the right answers',
      async run({ render, shown, expect, ...tools }) {
        show(render)
        for (const option of ['Jupiter', '6', 'Ice']) {
          await choose(tools, option)
          await press(tools, option === 'Ice' ? 'Finish' : 'Next')
        }
        expect(shown('You got 2 of 3 right.'), 'Jupiter and Ice are right, 6 is not. The quiz should say “You got 2 of 3 right.”')
      },
    },
    {
      name: 'Starts again with nothing chosen',
      async run({ render, screen, shown, expect, ...tools }) {
        show(render)
        for (const option of ['Jupiter', '8', 'Ice']) {
          await choose({ screen, ...tools }, option)
          await press({ screen, ...tools }, option === 'Ice' ? 'Finish' : 'Next')
        }
        await press({ screen, ...tools }, 'Start again')
        const checked = screen.queryAllByRole('radio').filter((radio) => (radio as HTMLInputElement).checked)
        expect(shown('Question 1 of 3') && checked.length === 0, 'After “Start again”, the quiz should be on question 1, with no answer chosen.')
      },
    },
    {
      name: 'The reducer never changes the state it gets',
      run({ expect }) {
        const state = frozen(createQuiz(questions()))
        let next: Parts.QuizState | undefined
        try {
          next = quizReducer(state, { type: 'answered', question: 'q1', option: 'Jupiter' })
        } catch {
          expect(false, 'The reducer tried to change the state it was given. Return a new object, with new answers inside it.')
        }
        expect(next !== state, 'An answer is a change, so the reducer should return a new state.')
      },
    },
    {
      name: 'Nothing changes, the same state comes back',
      run({ expect }) {
        const state = createQuiz(questions())
        expect(quizReducer(state, { type: 'went_on' }) === state, 'Going on without an answer changes nothing. Return the same state, so that React can skip the rest.')
      },
    },
  ]
}

import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'testing-hooks',
  cast: { frame: ['test'], triangle: ['scoresReducer'], square: ['ScoresProvider'], circle: ['useScores'], bar: ['renderHook'], ring: ['result'] },

  recap: {
    idea: 'Test each rule at the smallest part that holds it: a reducer as a function, a shared hook with `renderHook` and its real provider, and the page once for the whole.',
    sample: 'recap.tsx',
    use: ['A reducer or a hook holds rules that are slow to reach through a page', 'Several components share the hook'],
    avoid: ['One component uses the hook. Test that component'],
    remember: [
      'A reducer needs no `render`. Freeze the state you give it.',
      'Change a hook’s state inside `act`.',
      'Read `result.current` again after every change.',
      'Put the real provider in `wrapper`, not a made-up value.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A board-game café keeps score on a tablet. A round of 50 points or more earns 10 extra, and Undo takes back the last score. You test the page as a player uses it, with labels, buttons and `await`.' },
    { type: 'evolution', steps: [
      { label: '1. The page', note: 'Everything is in one component. The bonus, the undo and the total sit between the state and the form, so **the only way to a rule is through the page**.', sample: 'score-sheet-1.tsx', marks: [8, 12] },
      { label: '2. Its tests', note: 'Someone writes `> 50` in place of `>= 50`. **All three tests fail**: the one for two rounds, the one for two players and the one for Undo. None of them names the bonus. And to try one more number, you type, click and read the page again.', sample: 'score-sheet-1.test.tsx', marks: [11, 18] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**One fault fails many tests.** Every test passes through every rule, so the list of failures does not say which rule is wrong.',
      '**Each case costs a whole page.** Rules have edges, such as 49 and 50, and an empty sheet. Through a page, people skip them.',
      '**Shared logic has no page of its own.** When five screens use the same hook, which one should test it?',
    ] },
    { type: 'prose', text: 'You need to reach the rules directly, and still know that the page uses them.' },
  ],

  concept: [
    { type: 'prose', text: 'Test a rule at the smallest part that holds it. Here the rules move into `scoresReducer`, `ScoresProvider` holds the state, and `useScores` hands it to any component.' },
    { type: 'code', sample: 'use-scores.tsx', marks: [13, 28] },
    { type: 'heading', text: 'Three parts, three kinds of test' },
    { type: 'list', items: [
      '**The reducer** is a plain function. Give it a state and an action, and compare what comes back. No page, no React, no `await`.',
      '**The hook** needs a component to run in. `renderHook` makes a small one, runs the hook in it, and puts what the hook returns in `result.current`.',
      '**The page** needs one test or two, to prove that its fields and buttons reach the hook.',
    ] },
    { type: 'heading', text: 'What renderHook gives you' },
    { type: 'list', items: [
      '`result.current` is what the hook returned **the last time it ran**. Read it again after each change.',
      '`rerender(value)` runs the hook again with a new argument. Its state stays.',
      '`unmount()` takes the component away, so the cleanup of its effects runs.',
      '`wrapper` is a component to put around it, such as a provider.',
    ] },
    { type: 'heading', text: 'Why act is here' },
    { type: 'prose', text: 'When a person clicks, user-event waits for React. Here the test calls `score` itself, so nobody waits. Inside `act`, React runs the hook again before the next line. Without it, `result.current` is still the old value.' },
    { type: 'heading', text: 'A provider in a test' },
    { type: 'prose', text: 'Use the real `ScoresProvider`. It is fast, and it is what the app uses. Each `renderHook` and each `render` has a provider of its own, so one test never sees the scores of another. Test the hook without a provider as well: a clear message there saves the next developer an hour.' },
    { type: 'heading', text: 'When to use renderHook' },
    { type: 'list', items: [
      '**Yes:** several components share the hook, or a library offers it.',
      '**Yes:** a case is hard to reach on any page, such as a new argument at the right moment.',
      '**No:** one component uses the hook. Test the component, and you can change the hook without touching the test.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**You learn which rule broke**, and an edge case takes one line.',
      '**The tests know more of the inside.** Rename an action, and the reducer’s tests change too.',
      '**Good parts can be joined badly.** Every rule can pass while the button calls the wrong function. That is what the test of the page is for.',
    ] },
    { type: 'callout', title: 'Pattern or practice?', text: 'Testing is an **engineering practice**. `act` comes from React. `renderHook` comes from Testing Library: React has nothing like it.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Testing Components** explains queries, user-event and `await`, which the test of the page uses.',
      '**Reducers with useReducer** explains why a reducer must not change its state.',
      '**Context Provider** and **Custom Hooks** build the parts that are tested here.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The rules, apart from the page', sample: 'scores.ts',
      notes: [
        { lines: [5, 5], text: '`scoresReducer` takes the scores and an action, and returns the new scores. It knows nothing of React.' },
        { lines: [8, 9], text: 'The bonus has one place.' },
        { lines: [11, 12], text: '`slice` makes a new list. On an empty one it gives an empty one.' },
        { lines: [16, 18], text: 'The total is worked out from the scores, so it is a function too.' },
      ],
    },
    {
      stage: 'improved', title: 'Test the rules as functions', sample: 'scores.test.ts',
      notes: [
        { lines: [4, 7], text: 'Both sides of the edge. With `> 50` by mistake, the second line fails, and the name of the `test` says which rule it was.' },
        { lines: [11, 11], text: 'A frozen list cannot be changed. If the reducer tries, for example with `push`, it throws.' },
        { lines: [19, 26], text: 'A game is a list of actions. `reduce` gives them to the reducer one after another, as React would.' },
        { lines: [27, 28], text: 'Check the end of the game, not every step. The other tests know the steps.' },
      ],
    },
    {
      stage: 'recommended', title: 'Test the hook with its provider', sample: 'use-scores.test.tsx',
      notes: [
        { lines: [6, 6], text: '`renderHook` takes the hook itself. `wrapper` puts the real provider around it.' },
        { lines: [9, 11], text: 'Change inside `act`, then read `result.current` again.' },
        { lines: [18, 20], text: 'Without a provider, the hook throws its own message. The function around `renderHook` lets `expect` catch it.' },
      ],
    },
    {
      stage: 'real-world', title: 'One test for the whole page', sample: 'score-sheet.test.tsx',
      notes: [
        { lines: [9, 9], text: '`render` takes a `wrapper` as well.' },
        { lines: [11, 14], text: 'From the field, through the hook and the reducer, back to the page. Ana’s total proves that the score went to the right player.' },
        { lines: [16, 18], text: 'Undo is joined to its button, and the button knows when there is nothing left. The bonus is not here: its own test has it.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Values taken out of the result', kind: 'assumption', wrong: 'mistake-taken-wrong.tsx', right: 'mistake-taken-right.tsx', why: 'The hook works, and the test says 0. `totalOf` was taken out before the score, so it belongs to the first run of the hook, when the sheet was empty. After `act`, the new one is in `result.current`. Read it from there each time.' },
    { title: 'A state that is not frozen', kind: 'implementation', wrong: 'mistake-frozen-wrong.tsx', right: 'mistake-frozen-right.tsx', why: 'Write the reducer with `scores.push(…)` and `return scores`, and the first test still passes: the list has the right scores in it. On the page, React gets the same list back, sees no change, and goes on showing 0. With a frozen list the reducer throws “Cannot add property 1, object is not extensible”.' },
    { title: 'A provider that is made up', kind: 'maintainability', wrong: 'mistake-fake-wrong.tsx', right: 'mistake-fake-right.tsx', why: 'The test hands the page a total of 60, and finds 60. Remove the bonus from the reducer, and it still passes: no real rule ever ran. It also has to change each time the context gets a new value. Use the real provider, and get to 60 as a player does.' },
  ],

  assessment: [
    { id: 'rerender', kind: 'predict', objective: 1, prompt: 'What does this test log?', sample: 'question-rerender.tsx', options: [
      { text: '`10`', correct: true, because: '`rerender` runs the hook again in the same component. `useState` uses its first value only once, so the state stays 10.' },
      { text: '`20`', correct: false, because: 'The hook does get 20. But `useState` looks at its argument only in the first run.' },
      { text: '`undefined`', correct: false, because: '`result.current` always holds what the hook returned last, and it returns `points`.' },
      { text: 'Nothing: `rerender` needs `act`', correct: false, because: 'Testing Library already puts `act` around `rerender`.' },
    ] },
    { id: 'edge', kind: 'single', objective: 0, prompt: 'A round earns extra points from 50 on. Which rounds test that rule best?', options: [
      { text: '49 and 50', correct: true, because: 'They are the two sides of the edge, where `>` and `>=` differ.' },
      { text: '10 and 90', correct: false, because: 'Both give the same result with `> 50` and with `>= 50`, so the common mistake passes.' },
      { text: '50 and 51', correct: false, because: 'Both earn the extra points. A rule that gives them to everyone would pass.' },
      { text: 'Every number from 0 to 100', correct: false, because: 'It would notice, but 99 of the checks add nothing that 49 and 50 do not say.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The hook works, and this test fails at its last line. Which line is wrong?', sample: 'question-spot.tsx', line: 8, because: 'The test changes state itself, outside `act`. React has not run the hook again when the last line reads `result.current`. Write `act(() => result.current.score(\'Ana\', 20))`.' },
    { id: 'frozen', kind: 'scenario', objective: 0, prompt: 'All tests of a reducer pass, but on the page a new score never appears. What was missing in the tests?', options: [
      { text: 'A frozen state: the reducer changes the old list and returns it', correct: true, because: 'The values are right, so a comparison passes. React sees the same list and thinks that nothing changed.' },
      { text: '`act` around the call of the reducer', correct: false, because: 'A reducer is a plain function. `act` is for changes in a component.' },
      { text: '`renderHook` around the reducer', correct: false, because: 'A reducer is not a hook, and calls none.' },
      { text: '`await` before `expect`', correct: false, because: 'The reducer returns at once. There is nothing to wait for.' },
    ] },
    { id: 'plain', kind: 'boolean', objective: 1, prompt: 'A test can call a hook that uses `useState` directly, as it calls a reducer.', answer: false, because: 'React throws “Invalid hook call”. A hook runs only while a component renders, and `renderHook` provides one.' },
    { id: 'one', kind: 'scenario', objective: 1, prompt: '`useFilter` is used by one component, `GameList`. How do you test its rules?', options: [
      { text: 'Through `GameList`: type in the filter, and check which games are shown', correct: true, because: 'That is what people rely on. You can rewrite the hook later, and the test stays.' },
      { text: 'With `renderHook`, because every hook needs a test of its own', correct: false, because: 'It would repeat what the component’s test proves, and tie the test to the inside.' },
      { text: 'By replacing `useFilter` with a fake one in the test of `GameList`', correct: false, because: 'Then the rules never run in any test.' },
      { text: 'Not at all, because hooks are an inner detail', correct: false, because: 'The hook is a detail. Its rules are not: people see them on the page.' },
    ] },
    { id: 'missing', kind: 'identify', objective: 2, prompt: 'Which line checks that `useScores` complains when there is no provider?', options: [
      { text: '`expect(() => renderHook(useScores)).toThrow(\'needs a ScoresProvider\')`', correct: true, because: '`expect` calls the function and catches the error.' },
      { text: '`expect(renderHook(useScores)).toThrow(\'needs a ScoresProvider\')`', correct: false, because: '`renderHook` throws before `expect` gets anything, so the test fails.' },
      { text: '`expect(renderHook(useScores).result.current).toBeNull()`', correct: false, because: 'It throws too. The hook never returns `null`.' },
      { text: '`renderHook(useScores, { wrapper: ScoresProvider })`', correct: false, because: 'This has a provider, so nothing is missing.' },
    ] },
    { id: 'fake', kind: 'scenario', objective: 2, prompt: 'A test gives `ScoreSheet` a made-up context value with a total of 60, and checks for 60. What does it prove?', options: [
      { text: 'Only that the page shows the total it is given', correct: true, because: 'No score was added and no rule ran. The provider and the reducer could be broken.' },
      { text: 'That the bonus is added', correct: false, because: 'The test wrote 60 itself. The reducer never ran.' },
      { text: 'That `ScoresProvider` works', correct: false, because: 'The real provider is not in this test.' },
      { text: 'That the page works without a provider', correct: false, because: 'The page has one here, with a value that is made up.' },
    ] },
  ],

  references: [
    { title: 'React Testing Library: renderHook', url: 'https://testing-library.com/docs/react-testing-library/api#renderhook' },
    { title: 'React: act', url: 'https://react.dev/reference/react/act' },
    { title: 'React: useReducer', url: 'https://react.dev/reference/react/useReducer' },
    { title: 'React: Reusing Logic with Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'Vitest: expect', url: 'https://vitest.dev/api/expect.html' },
  ],
}

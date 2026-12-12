# Adding a Lesson

A lesson is content. You add files under `src/content/`, and every screen picks it up: the library, the lesson pages, Challenge Arena, Mastery Tracker and Lab Overview. Nothing outside that folder changes.

The quickest way to learn the format is to read an existing lesson, such as `src/content/lessons/render-props/`.

## 1. Describe it

Add the lesson to `src/content/topics.ts`: its title, summary, category, difficulty, objectives, and a picture made of shapes. Planned lessons and their categories are in [CURRICULUM.md](CURRICULUM.md).

## 2. Write it

Create `src/content/lessons/<id>/`:

| File | What it holds |
| --- | --- |
| `lesson.ts` | The text of all nine sections, the questions and the challenge |
| `scene.ts` | The visualization: parts, lines and steps |
| `samples/` | Every piece of code the lesson shows, as real files |
| `samples/challenge/` | `starter/`, `solution/`, `wrong/` and the checks in `spec.tsx` |

The exact format, with comments, is `src/content/schema.ts`.

- **Cast.** Give each part of the pattern a shape in `cast`. A part's name in backticks then gets its shape wherever it appears. A lesson has at most six.
- **Text.** Only `code` in backticks and `**bold**` are allowed.
- **Right answers.** List the right option first. The app shuffles them.

## 3. Publish it

Add the lesson to `src/content/lessons/index.ts`, in the same order as in `topics.ts`. To put it in a learning path, add its id in `src/content/paths.ts`.

Adding a lesson to a path means that learners who had completed the path have one more to do.

## 4. Prove it

Copy these tests from an existing lesson and adapt them:

| Test | What it proves |
| --- | --- |
| `scene.test.tsx` | React really runs what each step of the visualization says it runs |
| `samples.test.tsx` | The samples work, and the mistakes really go wrong |
| `challenge.test.tsx` | The solution passes, the starter does not, and each wrong solution fails for its own reason |

Then run `npm run check`. The build stops and lists the problems if the content is incomplete, for example when a file is missing or a question has two right answers. The browser tests take every published lesson from start to Mastered.

## Before you publish

Go through the [definition of done](CURRICULUM.md#5-definition-of-done-for-a-lesson).

# Phase 26: Fifteenth Batch of Lessons

**Goal:** Open the path Forms and Interactive UI with three full intermediate lessons, Form Validation, Keyboard and Focus and Form Actions, which with Events, Building Forms and Optimistic Updates give it six of its seven lessons.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 25 report, as the lesson map suggests; the product owner asked for this plan on 2026-12-20, after merging Phase 25 as pull request #21.

**Method:** As in Phases 12 to 25. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone. The browser test of each new challenge runs as soon as the challenge exists. Review every new screen in both themes and at every width before the full check. Run the full check in a console of its own (PROGRESS, known issues).

## Constraints

- Content only. No new dependency and no change to the app. If a lesson needs one, ask first. A browser test of a lesson, as for View Transitions, is allowed.
- Existing lessons, addresses and saved progress stay as they are.
- The sandbox never sends a form (D-66). Servers are modules that wait with timers, and their waits are parameters.
- **jsdom has no `showModal`.** Keyboard and Focus uses the native `<dialog>`. Its unit tests and checks give jsdom a stand-in that does what Edge did in the probe below, only where the browser has none; a browser test of the lesson checks the real dialog in Edge.
- No example or mistake is taught twice. Already taught: a form that keeps its values, `FormData`, `name`, `required` and labels, sending twice, and losing the text after a failure (Building Forms); `useActionState`, `isPending`, a form that forgets what was typed after an action, an action called outside a transition, and a saving message with `role="status"` (Actions); key events, Escape in a dialog, arrow keys in a menu, and controls that work only with the mouse (Events); focusing an element with a ref (Refs); the form’s `action` leaving the text until the action ends (Optimistic Updates).
- **Form Validation** owns when to check (on submit, when a field is left, then while it is corrected), where the rules live (one module that the page and the server both run), rules across fields, the browser’s own checks and when to turn them off, rules that only the server can check, and errors that everyone can perceive: `aria-invalid`, `aria-describedby`, a summary, and the focus on the first field to fix. Libraries such as Zod and React Hook Form appear as examples, never as a requirement.
- **Keyboard and Focus** owns where the focus goes when the page changes (a dialog opens and closes, a card is added or deleted), the native `<dialog>` and `inert`, one tab stop for a group with arrow keys inside it (a roving `tabIndex`), focus that can be seen, and `useId` to connect labels and descriptions. It points to Events for key events, and to Refs for `focus()`.
- **Form Actions** owns React DOM’s form features beyond `useActionState`: `useFormStatus` in a part inside the form, `formAction` for a second button, which fields React resets after an action and which it does not, `requestFormReset`, and submissions that run at the same time. It points to Actions for `useActionState`, and to Optimistic Updates.
- Planned lessons are not named in any text. The nearest are Dynamic and Multi-Step Forms, Server Functions, Portals, Refs as Props, Imperative Handles, Layout and Insertion Effects, Server State and Client State, Component Library Architecture, Visual and Accessibility Testing and Testing Components.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own. A check that starts something async finishes it before it ends.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. A visualization step’s caption and its list of what ran leave the step buttons where they are at 1280 by 760. A playground’s “Try this” does not make the text panel scroll at 1280 by 900. A name in a circle fits the circle. No table wider than three columns, which would scroll on a phone (PROGRESS, known issues).
- Example worlds not used before: a marathon’s entry form, a small team’s kanban board, and a conference’s talk proposals.

## Checked before planning

Tested against the installed React 19.3.1 and React DOM 19.3.1, in jsdom and in Edge, on 2026-12-20. Each becomes a sample test in the lesson that owns it:

- **`useFormStatus`.** In a part inside a `<form action>`, while the action runs: `pending` true, `data` the submitted `FormData`, `method` “get”, `action` the function. The part that renders the form itself is not told.
- **The reset.** When the action ends, React empties the fields that the form keeps (`defaultValue`); a field kept in state keeps its value. It also empties them when a `useActionState` action returns errors instead of throwing. An action that throws reaches the nearest error boundary.
- **`formAction`.** On a second button, it replaces the form’s action. A submit button with a `name` and a `value` adds them to the `FormData`; the other button does not.
- **`requestFormReset`.** Called outside a transition, React logs “requestFormReset was called outside a transition or action”, and the form is still emptied. In `startTransition`, it empties the form without a message.
- **Two submissions.** Two clicks on the submit button of a plain form action start the action twice, before the first has ended.
- **The browser’s checks.** A `required` field that is empty blocks the action, also through `requestSubmit`, and fires `invalid`. `setCustomValidity` makes `checkValidity` false, with that message.
- **`useId`** gives ids such as `_r_0_` and `_r_1_`, one for each part. **`autoFocus`** focuses the field when it appears. **`inert`** set to true writes the attribute; false leaves it out.
- **`<dialog>` in Edge.** `showModal` moves the focus to the first field in the dialog, and the page behind cannot take the focus. Escape closes it, and the focus returns to the button that opened it. An element inside `inert` cannot take the focus. jsdom has no `showModal`.

## The lessons

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Form Validation | Full, intermediate, recommended. State technique, secondary engineering practice; source React | A marathon’s entry form: name for the bib, email, date of birth, distance and an emergency phone. Errors appear at the first letter, stay after they are fixed, are only red, and the server refuses a bib name already taken while the page said nothing. The rules on the page and on the server disagree | One field’s life: untouched, typed without a message, left and checked, corrected with the message going as soon as it is right; then a submit that checks every field, puts the focus on the first to fix, and an answer from the server | The entry form. No message before a field is left or the form is sent; each message goes as soon as the field is right; a runner under 18 on race day cannot enter the marathon; every error is in text, linked with `aria-describedby` and marked with `aria-invalid`; a submit puts the focus on the first field to fix; a bib name taken on the server is shown at its field, with everything typed still there |
| Keyboard and Focus | Full, intermediate, recommended. Engineering practice, secondary React API; source React and the browser | A small team’s kanban board. The toolbar takes six presses of Tab, “Add a card” opens a box that the keyboard cannot reach, Escape does nothing, and deleting a card throws the focus to the top of the page | Where the focus is, step by step: one Tab into the toolbar, arrows inside it, a dialog that takes the focus, Escape that brings it back, a card added, and a card deleted with the focus moving to the next one | The board. The toolbar is one tab stop with arrows, Home and End; “Add a card” opens a dialog with the focus in its title field; Escape and Cancel bring the focus back to the button; a new card takes the focus; deleting a card puts the focus on the next card, or on the column’s heading when none is left; labels and descriptions are linked with `useId` |
| Form Actions | Full, intermediate, recommended. React API, from React DOM; source React DOM 19.0 | A conference’s talk proposals: a title, an abstract and a level, with Submit and Save draft. The button does not know that the form is sending, Save draft runs the same code as Submit with a flag, a second click sends the proposal twice, and “Start again” empties nothing | One submission: the click, React calling the action in a transition with the `FormData`, the button inside the form told by `useFormStatus`, the action ending and React emptying the fields it can; then Save draft, which runs its own action | The proposal form. A submit button that says “Sending…” and cannot be pressed again while the form is sent, from `useFormStatus`; Save draft through `formAction`, without sending; the form emptied after a proposal is sent, and kept after a draft is saved; “Start again” with `requestFormReset`; the chosen level kept after a reset because it is state |

## What could go wrong for a learner

Each line is a claim or a check in the part that owns it:

- Errors at the first letter typed, before the person has finished (Form Validation).
- An error that stays after the field is right, until the next submit (Form Validation).
- An error shown only in red, or not linked to its field (Form Validation, a mistake on accessibility).
- Rules written twice, on the page and on the server, that disagree (Form Validation).
- The browser’s messages and your own both shown, or the browser’s checks turned off with nothing in their place (Form Validation).
- `tabIndex` above 0, which changes the order of the whole page (Keyboard and Focus).
- A focus outline removed without another sign of focus (Keyboard and Focus).
- Ids written by hand that clash when a part is used twice (Keyboard and Focus, with `useId`).
- `autoFocus` in a part that appears many times, or by itself, which takes the focus from where the person was (Keyboard and Focus).
- A dialog built from a `div`, which the keyboard and screen readers do not treat as one (Keyboard and Focus, in the concept).
- `useFormStatus` in the part that renders the form: it never says pending (Form Actions).
- A second click that sends the form again while it is being sent (Form Actions).
- `requestFormReset` outside a transition: an error in the console (Form Actions, a question).
- A field kept in state, expected to be emptied by the reset (Form Actions).

## Paths

- **Forms and Interactive UI** opens with Events, Building Forms, Form Validation, Keyboard and Focus, Form Actions and Optimistic Updates, in the order of the lesson map: six of its seven lessons. Dynamic and Multi-Step Forms, the last, comes later.
- **Component Libraries and Design Systems** is not opened. Keyboard and Focus belongs to it too, but its first lessons are not written.
- Related lessons: Form Validation with Building Forms, Actions, Keyboard and Focus and Form Actions; Keyboard and Focus with Events, Refs, Headless Components and Compound Components; Form Actions with Actions, Building Forms, Optimistic Updates and Form Validation. Building Forms, Actions, Events and Refs link back.

## Tasks

- [x] **1. Form Validation**
- [x] **2. Keyboard and Focus**
- [x] **3. Form Actions**
- [x] **4. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, each new playground used in Edge, `npm run check`, documents (PROGRESS, DECISIONS D-92 and D-93, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- The product owner approved the plan on 2026-12-20, without changes.
- **Form Validation** keeps the values in state and sends with `onSubmit`, so React’s reset after an action does not touch them; the lesson does not teach that reset again. Its rules live in `rules.ts`, which the fake server imports too. The real-world stage writes the same rules with Zod 4.6.7, already a dependency of the project; a test checks that both give the same messages for nine entries, the empty one included.
- **A message inside the label** became part of the field’s name (“Email Enter an email…”), so the messages stand after their labels.
- **The challenge’s checks** first overlapped: “Removes a message as soon as the field is right” passed for the starter, which never showed one, and two other checks tested the linking and the timing again. Each check now tests only its own claim; the starter passes one check out of seven.
- The browser review of every Form Validation screen, in both themes and at six sizes, passed at the first run.
- **Keyboard and Focus** has three tools, Add a card, Only mine and Hide Done, instead of six: every tool must work in the playground, and three are enough for the arrows, Home and End. The source is React DOM (`flushSync`, `autoFocus`, `inert`), with `useId` from React and `<dialog>` from the browser.
- **The stand-in for `<dialog>`** lives in the challenge’s checks, which may import only React, and the lesson’s tests import it from there. It gives jsdom `showModal` and `close`, and only where they are missing.
- **Escape** first closed the dialog in jsdom and not in Edge: a browser cancels a modal dialog only for a real key, never for one sent by a script. The lesson’s browser test found it, with the solution at 6 of 7. `pressEscape` now sends the key and then does what the browser would, unless the page prevented it, in jsdom and in Edge alike.
- **A check passed for nothing.** “Escape and Cancel give the focus back” passed its first half for the starter, which has no dialog to close. It now requires the dialog to be open first.
- Also checked in Edge, by the lesson’s browser test: the page behind an open dialog cannot take the focus and is not under the mouse, `:focus-visible` matches after a key and not after a click, and nothing inside `inert` takes the focus.
- **Form Actions teaches a different rule about the reset than planned.** The plan said that a level kept in state stays after the reset. It is true for text only. In jsdom and in Edge, a `<select>` with `value` from state shows its first option after the reset, a radio with `checked` its first choice, and a checkbox is unticked, while the state still holds the choice: the page and the state disagree, and the next proposal is sent at the wrong level. The lesson teaches that the reset puts every field back to its default, with a table of what each kind of field does. The level is a group of radios with `defaultChecked` from the state, because a `<select>` keeps the `defaultValue` it was first given.
- **The problem** changed with it: first a draft that empties the form, then everything in state, which sends the talk at the wrong level. “Start again empties nothing” was dropped.
- **A button whose `formAction` is a function cannot have a name.** React keeps the name for itself and writes an error, and the data has none. So the name and value of the form’s own button tell which one was pressed.
- **An action that never ended held back the reset of every later test**, through a test helper that kept only the last of its waiting calls. Each check of the challenge now answers everything it started, also when it fails.
- **user-event does not notice a form reset**, and types after the old text. Tests and checks clear a field before they type in it again.
- **Found by looking at the screens:** the pictures of Form Validation and Keyboard and Focus were nearly the same, so the second was drawn again; and the objectives of the two new lessons showed their backticks, because objectives are plain text (now in ADDING_A_LESSON).
- **The full check found a test of the lesson Activity (Phase 25) that failed every time.** It gave a timer 30 ms to catch up at the next frame, and the frame comes after 32 to 48 ms. It waits 200 ms now. The lesson itself is right, and was not changed.

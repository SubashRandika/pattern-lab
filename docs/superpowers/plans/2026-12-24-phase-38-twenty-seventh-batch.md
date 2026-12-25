# Phase 38: Twenty-Seventh Batch of Lessons

**Goal:** Publish Component Variants, Tokens and Theming, and the guide “Controlled or uncontrolled components”. They open the path Component Libraries and Design Systems with seven of its nine lessons. PatternLab then has 88 of its 98 lessons, and 10 of its 12 guides.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 37 report and in CURRICULUM.md section 7. Phase 37 was merged as pull request #33.

**Method:** As in Phases 12 to 37. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-24.

## Constraints

- Content only. No change to the app, and no new dependency.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `component-variants` and `tokens-and-theming` for the lessons, and `controlled-or-uncontrolled` for the guide.
- Both lessons are full, intermediate and recommended, with all nine sections. Component Variants is a component pattern, and Tokens and Theming is architecture. Their challenges check what the learner's code does.
- **The playground takes `.ts` and `.tsx` files only.** The CSS of both lessons stands in a file of text, `styles.ts`, that the page renders in a `<style>`. The lessons say that a real app uses a `.css` file. Allowing `.css` files would be a change to the app, and is not needed.
- Nothing is taught twice. Already taught:
  - a page's class that replaces the look, and `...rest` (Polymorphic Components)
  - many yes-or-no props, and parts in place of props (Composition over Configuration)
  - names, types and errors of a component's props (Component API Design)
  - behaviour without a look (Headless Components)
  - making a context, and which readers a change runs (Context Provider, Efficient Context)
  - saving a setting (Persisting State), and a script that sets the theme before the first paint (Hydration)
  - `matchMedia` and leaving it again (Browser APIs)
  - how a value is controlled, and the mistakes with it (Controlled and Uncontrolled Components)
- **Component Variants** owns the choices of look that a component offers: a few named ones, one table that turns them into classes, defaults, and combinations with a rule of their own.
- **Tokens and Theming** owns the values behind the look: names for what a colour is for, one place that gives them values, and other values for the whole page or a part of it.
- Class libraries for variants and Tailwind are not taught. At most one sentence says that they exist.
- No text names a planned lesson. The limits for recaps, tables, code lines and drawings are as in Phase 37.
- Example worlds not used before: a self-service laundry, the control desk of a planetarium, which has to be dark during a show, and a campsite for the guide.

## Checked before planning

Tried on 2026-12-24 with React 19.3.1 in a temporary test that is removed again, and with Edge 159 in a script outside the project.

**Variants**

- **The order in `className` does not matter.** `"b a"` and `"a b"` gave the same colour: of two equal rules, the later one in the CSS wins. So a page cannot safely overrule a look by adding a class at the end.
- With `@layer`, the class of the app won over a stronger selector of the component's layer.
- **A choice that the table does not know gives no class and no error**: `button`, and nothing else. `null` does the same, because a default stands in only for `undefined`.
- Joining a `className` that is not given wrote the word `undefined` into the class.
- A choice that is passed on to the element ends up in the HTML: `tone="danger"` without any warning, `loading` and `isWide` with one.

**Tokens and themes**

- **A token made from another token does not follow a theme inside the page.** `--button: var(--base)` on `:root` kept the light colour inside a dark part, although `--base` was dark there. Written for every theme, it followed.
- A misspelt token gives no error. The line does not fall back to the one before it: the text took the colour of its parent, and a background became transparent.
- What stands outside the themed element, as a portal in the body does, has the colours of the page and not of the part that opened it.
- `light-dark()` followed the system, and `color-scheme` on a part changed that part alone, also when the colour came through a token.
- Without `color-scheme`, a text field stayed white in a dark part. With it, the field became dark.
- In forced colours, a button without a border had its background taken away, and nothing showed its edge.
- **A theme in a context ran all 50 components that read it. A theme in an attribute ran none.**
- jsdom reads tokens and gives them on to the elements below, so the checks of a challenge can read a colour.

**To be checked while writing:** tokens made from tokens in jsdom, both challenges and playgrounds in Edge, contrast of every theme in the samples, a page's class against a variant, and a portal with a theme of its own. What is not tried is not said.

**Tried while writing Tokens and Theming (2026-12-25, jsdom 31.2 and Edge 159)**

- jsdom gave the same colours as Edge for tokens, tokens made from tokens, `light-dark()` and `color-scheme`. Only the grey of a dark text field differs. jsdom always counts as a light system.
- **With `light-dark()`, a token made from another one does follow a theme inside the page**, because both colours are handed on. So the lesson recommends it for light and dark, and shows sets of values for the general case.
- A part with its own theme keeps the text colour of the page until it says `color` again. This became a question and a check of the challenge.
- Scroll bars followed `color-scheme` in Edge, seen once in a script. No test keeps checking this.
- A canvas ignored the text `light-dark(…)`. An attribute that a parent writes in an Effect came too late for a drawing in its child.
- **Changed from the plan:** the challenge does not check the choice of the system. A page cannot change that choice, so on a light computer a wrong solution would pass. It checks the text field and the contrast of the hint in its place. The browser test of the lesson covers the choice of the system.

## The lessons

| | The problem | What it shows |
| --- | --- | --- |
| Component Variants (full, intermediate, recommended) | The laundry's app has one button, and it has collected `isPrimary`, `isDanger`, `isSmall` and `isQuiet`. A page sets two that do not go together, and the button that stops a machine looks harmless | One prop for each question, with named answers. A table from each answer to its class, and types that come from the table. Defaults. A combination with its own rule, and one that the types forbid. The page's own class is added. When it is another component and not another variant |
| Tokens and Theming (full, intermediate, recommended) | The control desk of a planetarium has its colours written in every component. During a show, its white screen lights up the dome. A first dark theme misses the menu and half of the buttons | Tokens named by their job and not by their colour. One place with the values, and a theme as another set of values. An attribute on the page, or on a part of it. Following the system until somebody chooses. When React needs to know the theme, such as for a drawing on a canvas, and when it does not |

## The guide

**Controlled or uncontrolled components.** A campsite's booking page has a picker for the pitch, used on three pages: a plain form, a map that marks the pitch, and a “Surprise me” button. The guide decides **for a component that you write**, and compares three approaches: controlled, uncontrolled, and one that offers both. The lesson explains how each works, so the guide does not repeat it. Its lessons are Controlled and Uncontrolled Components and Building Forms.

## Visualizations and challenges

| | Visualization | Challenge |
| --- | --- | --- |
| Component Variants | A button is asked for “danger” and “small”: each answer is looked up in the table, the default fills in what is missing, the rule for the combination adds its class, and the page's class comes last | Refactor the laundry's `MachineTag` from yes-or-no props to named choices, with defaults, one rule for a combination, the page's class, and nothing left over in the HTML |
| Tokens and Theming | The show starts, and the operator chooses dark: one attribute changes, the tokens get other values, and the parts change their look without running. A part with a theme of its own keeps it | Repair a dark theme: the menu in the portal stays white, a token made from another one does not follow, the choice of the system is ignored, and a part with its own theme loses it |

## What could go wrong for a learner

- Yes-or-no props that contradict each other (Component Variants, discover).
- A class from the page that is meant to overrule the look, and does not (Component Variants, a mistake).
- Class names put together from pieces, so that a wrong choice is silent (Component Variants, a mistake).
- A choice that reaches the HTML (Component Variants, a mistake).
- A variant for every page, until nobody knows them all (Component Variants, a mistake).
- A variant that only changes the colour, so that somebody who does not see it misses the warning (Component Variants, a mistake).
- Tokens named after their colour, such as `--white`, which is black in the dark theme (Tokens and Theming, a mistake).
- A token made from another one, on the page only (Tokens and Theming, a mistake).
- A misspelt token (Tokens and Theming, a question).
- Every component reads the theme from a context to choose its colours (Tokens and Theming, a mistake).
- A dark page with white fields and scroll bars (Tokens and Theming, a mistake).
- A portal that leaves the theme behind (Tokens and Theming, a mistake).
- A dark theme whose text is too faint to read (Tokens and Theming, a question).

## Paths

- **Component Libraries and Design Systems** opens with seven of its nine lessons: Component Variants, Tokens and Theming, Slot Pattern, Keyboard and Focus, Polymorphic Components, Headless Components and Component API Design. It is a new path, so nobody loses an achievement.
- Related lessons: Component Variants with Composition over Configuration, Polymorphic Components and Component API Design; Tokens and Theming with Context Provider, Portals and Hydration. The nearest of them link back.

## Left for later

- Component Library Architecture and Design System Architecture, which complete the path. Both are for experts and short.
- `.css` files in the playground, and the folder tree block.
- The State Machines browser test that depends on timing. It failed again in the full check of Phase 37. Making it independent of timing is a small change to one test, outside this batch unless the product owner wants it here.

## Tasks

- [x] **1. Component Variants**, with its visualization, playground and challenge. The starter of the challenge passes two of the seven checks. That a class of the page loses to a later rule, and wins against a layer, is tried in Edge, in a browser test that stays
- [x] **2. Tokens and Theming**, with its visualization, playground and challenge. The starter of the challenge passes two of the seven checks. A browser test for what only a browser shows: `color-scheme`, the system's choice, a portal, printing, forced colours and a canvas
- [x] **3. The guide “Controlled or uncontrolled components”.** It recommends controlled for the campsite, and a small field around the picker when more plain forms come. The guide test in `e2e` now uses the category Testing as the one without a guide, because this guide belongs to Building Forms too
- [x] **4. Finish.** The new path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, and ADDING_A_LESSON when a new trap is found). **Changed from the plan:** one line of the app. The new category’s button was too wide for a small screen with more space in the text, so the category buttons may wrap. Approved by the product owner on 2026-12-25

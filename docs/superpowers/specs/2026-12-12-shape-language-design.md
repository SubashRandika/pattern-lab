# Shape Language: UI redesign

**Status:** approved and built, 2026-12-12
**Mockup:** [docs/mockups/shape-language.html](../../mockups/shape-language.html). Open it in a browser. It is throwaway code; none of it goes into the app.

## Why

The product owner finds the current interface "AI-ish". The causes are a stock palette (navy, cyan and violet with glow and grid), identical rounded cards, code-font labels above headings, pill badges, and diagrams that are hidden or cut off.

The new look has to come from how PatternLab teaches, so it could not belong to another product.

## Goals

- Each component keeps one shape and colour in the text, the diagram and beside its code.
- In Visualize, the explanation, diagram and code are visible together on a 1280 × 760 screen.
- Code looks like code in an editor such as VS Code.
- Each pattern can be recognised by its picture.

## Not changing

- Lesson wording (except names marked for shapes), tests of React behaviour, saved progress, the sandbox and all addresses.
- No feature is removed. Filters, list view, related patterns, "Read it as text", playback controls, resizable panels, drafts and the "I understand this" button all stay.
- No new 3D, sound or continuous animation.

## This would be a failure if

- A shape or colour means different things on one screen.
- Colour is needed to understand something.
- The diagram says less about React than it does today.

## Approaches considered

| Approach | Trade-off | Result |
| --- | --- | --- |
| A. Quiet lab: keep the palette, remove the decoration | Least work, but still looks like many dark developer tools | Not chosen |
| **B. Shape language** | Replaces the palette; each lesson needs shapes assigned | **Chosen by the product owner, 2026-12-12** |
| C. Cutting table: components as sewing pattern pieces | Memorable, but does not suit topics such as `useMemo` | Not chosen |

## Decided by the product owner

1. Direction B.
2. Dark is the default theme. Light stays available.
3. The code panel looks like an IDE, with the syntax colours the app uses now.
4. Nunito stays for body text (D-27).

Everything below is a proposal.

## The shapes

Every lesson has a **cast**: the named parts it talks about, with one shape each.

| Shape | Colour | Use it for | Compound Components | Render Props | State Reducer |
| --- | --- | --- | --- | --- | --- |
| Square | Blue | The part that owns the behaviour | Tabs | Search | useToggle |
| Circle | Red | The main part the caller supplies | Tab | showResults | limitReducer |
| Triangle | Yellow | The second part | Panel | Results | toggleReducer |
| Bar | Green | A supporting part | TabList | `<input>` | not used |
| Ring | Text colour | A shared or stored value | TabsContext | not used | State |
| Frame | Grey | The caller | App | App | Switch |

- A lesson uses each shape at most once, so a cast has six members at most. Any other part is a plain labelled box.
- A shape always appears with its name, except in pattern pictures, which are decorative.
- These colours appear only in shapes, the logo and the editor's markers for the open file and current lines. Buttons and text use the text colour.
- Success, warning and error keep their icons and words, so a red circle is never mistaken for an error.

**In text.** A name in backticks that belongs to the cast gets its shape. The author decides by adding the backticks, so an ordinary use of the word "context" stays plain.

**Connections.** Pointing at a name, a diagram part or a name in the code marks it in all three places. Diagram parts are already buttons, so keyboard and touch users get the same by selecting one.

## The diagram

| Look | Meaning |
| --- | --- |
| Filled | React runs it in this step |
| Thick outline | Takes part, but does not run |
| Thin outline | Not involved |
| Dotted outline, with the word "skipped" | React skipped it |

Lines keep their arrows, their different dashes and the key that explains them. The mockup leaves these out to stay simple.

A selected part still shows its description, below the diagram.

## The editor panel

Used wherever the app shows code.

- A file tab, then a path such as `tabs.tsx › Panel` when a step is about one function.
- Line numbers, indent guides and the existing syntax colours in both themes.
- The lines a step is about have a tint and a bar at the left edge.
- A part's shape sits beside the line that declares it, where an editor shows its icons.
- Marked names look like VS Code's "highlight occurrences". Names inside strings and comments are not marked.
- Long lines scroll sideways. They do not wrap.
- Nothing is imitated for show: no window buttons, status bar or file tree.

The playground's CodeMirror editor gets the same appearance, so reading and editing feel like one tool.

## Look

| Role | Dark | Light |
| --- | --- | --- |
| Background | `#15181e` | `#ffffff` |
| Second surface | `#1f242d` | `#eef1f5` |
| Text | `#f3f5f8` | `#15181e` |
| Secondary text | `#aab2c0` | `#565d6b` |
| Editor | `#0f1116` | `#ffffff` |
| Square | `#6b9bf8` | `#1f5fd6` |
| Circle | `#f7796a` | `#d5392a` |
| Triangle | `#f7c53a` | `#f3b70c`, edge `#9a6f00` |
| Bar | `#3cb68c` | `#14835f` |
| Frame | `#8b94a3` | `#7f8897` |

All text pairs were measured at 4.5:1 or better, and shape edges at 3:1 or better. Yellow on white fails, so in the light theme the triangle has a darker edge.

- **Type:** Gabarito for headings, Nunito for text, JetBrains Mono for code only. Gabarito replaces Space Grotesk. It is free to use (OFL) and bundled, so it works offline.
- **Structure:** 3 px rules separate regions. There are no cards, glow, grid or shadows, except shadows on floating menus and dialogs.
- **Corners:** square for regions, round for buttons and the search box.
- **Labels:** no small label above a heading, and no pill badges. Facts are written as text, such as "Intermediate, 45 minutes".
- **Motion:** unchanged. Only the diagram's connections move, and reduced motion is respected.
- **Logo:** square, circle, triangle and ring in a two-by-two block.

## Screens

**Navigation.** A top bar replaces the side menu and uses the full product names. Settings and the theme switch are on the right. Below 1024 px it becomes a menu.

| Screen | Design |
| --- | --- |
| Lab Overview | One large sentence, written with shapes, that sums up the next lesson, and one button. Below: the learning path as pictures, then recent activity and patterns explored. |
| Pattern Library | Large search, categories in a row, other filters behind one button. Patterns are picture cells, or rows in list view. |
| Lesson introduction | The pattern's picture and sentence, then objectives, prerequisites, related patterns and reading. |
| Discover, Implementation, Applications, Mistakes | Text on the left, editor on the right. The editor shows the code for the part being read. |
| Understand the concept | One reading column, with full-width editor blocks between paragraphs. |
| Visualize | Explanation, diagram and editor, side by side. |
| Code Playground | Tasks, editor, then preview above console. |
| Assessment, Challenge | Phase 7 builds these in the new style. Until then they keep their current notice. |
| Learning Paths | The path as ordered rows with pictures and progress. |
| Mastery Tracker | Each pattern's picture, its six levels as one bar, and what to do next. |
| Settings, errors, empty and loading states | Same content in the new style. |

**Sections.** The list of nine sections becomes a menu at the top of the lesson text, showing which are done. Every section also ends with a link to the next.

**Smaller screens.** Below 1024 px the columns stack: text, diagram, code. Between 1024 and 1279 px, Visualize shows text and diagram, with the code underneath.

## Content changes

Three additions, all checked when the app builds:

| Field | On | Purpose |
| --- | --- | --- |
| `cast` | Lesson | The parts, the names they go by in text and code, and their shapes |
| `pitch` | Topic | The Overview sentence |
| `figure` | Topic | The pattern's picture, described as positioned shapes |

Each diagram part also says which shape it is. A shape stands for one part, so it cannot be used twice.

The build fails if two parts share a name, or if a diagram part has a shape or a name that is not in the cast. A new lesson still needs no interface code.

Proposed sentences:

- **Compound Components:** Tabs holds one value. Every Tab and Panel reads it from context.
- **Render Props:** Search finds the results. showResults decides how they look.
- **State Reducer:** useToggle proposes a change. limitReducer has the last word.

## Order of work

I recommend doing this before Phase 7, because Phase 7 adds screens that would otherwise be designed twice.

1. Colours, type, logo, top bar and shared components
2. Editor panel, including the playground
3. Cast, diagram and connections between text, diagram and code
4. Overview, Library, lesson sections, Paths, Mastery and Settings
5. Remove old styles, update the documents, run all checks

The app works after each step.

## Done when

- `npm run check` passes: types, lint, unit tests, build, page sizes and browser tests.
- Every screen has no accessibility errors, sideways scrolling or console errors, in both themes, at the four tested widths.
- Visualize shows text, diagram and code together at 1280 × 760.
- New tests cover the cast rules, shapes in text, marked names in code and the four diagram looks.
- No page goes over its 200 KB script budget. The largest is 188 KB today, so shapes and highlighting are prepared during the build where possible.
- DESIGN_SYSTEM, ARCHITECTURE, DECISIONS and PROGRESS are up to date.

## Risks

| Risk | Response |
| --- | --- |
| Browser tests that look for the side menu or section list will fail | Update them in the step that changes each part, and keep what they verify |
| Later topics may not fit six shapes | Extra parts are plain boxes. Review the rules when the fourth lesson is written |
| Code beside long sections could drift from the text | The editor follows the part being read, and stacks under it on small screens |

## Replaces

Approval replaces the palette, glow, heading font and logo description in CLAUDE.md section 4, and the matching parts of DESIGN_SYSTEM.md. DECISIONS.md will record it, as D-27 did for Nunito.

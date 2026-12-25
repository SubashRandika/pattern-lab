# PatternLab: Design System

The style is called **Shape Language**. Every named part of a lesson has one shape and one colour, and keeps them in the text, the diagram and beside its code.

Tokens live in `src/app/globals.css`, components in `src/components/ui/`. See every component and state at `/design-system`.

## Principles
1. **Colour belongs to shapes.** Buttons, links and text are light on dark, or dark on light. If something is coloured, it is a part of a lesson, code or a status.
2. **A shape always has its name beside it**, except in a pattern's picture.
3. **Colour is never alone.** Shapes differ in outline, and statuses have an icon and a word.
4. **Code looks like an editor.** Ligatures are off, so `</` and `=>` appear as typed.
5. **Rules, not cards.** A 3 px rule separates regions. There are no cards, glow or background patterns.

## Shapes

| Shape | Colour | Use it for |
| --- | --- | --- |
| Square | Blue | The part that owns the behaviour |
| Circle | Red | The main part the caller supplies |
| Triangle | Yellow | The second part |
| Bar | Green | A supporting part |
| Ring | Text colour | A shared or stored value |
| Frame | Grey | The caller |

A lesson lists its parts in `cast`. It uses each shape at most once, so the shape identifies the part. Any other part of a diagram is a plain box.

Put `data-shape` on an element to give it and its contents `--shape` (fill), `--shape-line` (edge) and `--on-shape` (text on the fill). Inside an element with the class `linked`, pointing at a part, or selecting it in the diagram, marks that part everywhere. This is CSS only.

### In a diagram

| Look | Meaning |
| --- | --- |
| Filled | React runs it in this step |
| Thick outline | Takes part, but does not run |
| Thin outline | Not involved |
| Dotted, with the word "skipped" | React skipped it |

"React runs it" comes from the step's `runs` list, which tests compare with real React.

## Colour
Use semantic names (`bg-surface`, `text-fg-2`), never hex values. Dark is the default.

| Role | Tokens |
| --- | --- |
| Surfaces | `bg`, `surface` |
| Lines | `line` decorative, `control` for form fields, `fg` for the 3 px rules |
| Text | `fg`, `fg-2` secondary, `fg-3` hints |
| Interaction | `accent`, `accent-hover`, `on-accent`, `hover`, `--focus` |
| Status | `success`, `warning`, `error` |
| Code | `code`, `code-bar`, `code-number`, and `--code-token-*` |
| Shapes | `--square`, `--circle`, `--triangle`, `--triangle-line`, `--bar`, `--frame` |

In the light theme, yellow reaches only 1.6:1 against the background, so the triangle has a darker edge.

## Type
Gabarito for headings, Nunito for everything else, JetBrains Mono for code only. Fonts are bundled, so they work offline.

| Use | Size |
| --- | --- |
| Overview sentence | 34–72 px, depending on the window |
| Page title | 36 px, 48 px from 768 px wide |
| Section title | 24–36 px |
| Body | 16 px; 17 px in lessons |
| Code | 13 px, line height 22 px |

## Space, shape and depth
- Spacing uses Tailwind's 4 px scale.
- Regions have square corners. Buttons, selects and the search box are round. Other form fields have 6 px corners.
- Shadow is only for floating layers, which also have a 2 px edge.

## Motion
- 180 ms entrances. Motion shows what changed and is never decoration.
- Nothing loops except loading indicators.
- `prefers-reduced-motion` reduces every animation to an instant change.

## Contrast themes
Windows and other systems can replace our colours with the reader's own. Text, links and borders adapt by themselves. If an element's background or border colour says something, such as progress, give it the class `meaningful`.

## Writing
- No small label above a heading, and no badges. Write facts as text: "Intermediate, 45 minutes."
- Put a part's name in backticks to give it its shape.

## Icons
Lucide, 16 px beside text, hidden from screen readers when a label is present. Icon-only buttons need an `aria-label`.

## Responsive layout

| Width | Behaviour |
| --- | --- |
| Under 1024 px | The top bar becomes a menu. Text, diagram and code stack. |
| 1024 px and up | Full top bar. Text beside code, or text beside the diagram with code below. |
| 1280 px and up | Visualize shows text, diagram and code together, without scrolling from 760 px high. |

Words or a table that scroll by themselves go into a `ScrollArea`. It takes the focus only while it scrolls.

A recap uses one row and has to fit on a screen of 1280 by 760 px. A comparison guide is a column of rows, with one table and one set of questions.

Lesson sections have three layouts:
- **Rows**, for Discover, Implementation, Applications and Mistakes. Each piece of code stays in view beside the words about it.
- **One column**, for Understand the concept.
- **Workspace**, for Visualize and Code Playground. It fills the window.

## Components
Button, Input, Select, Tabs, Tooltip, Dialog, Popover, Page, Region, Status, Level, Progress, Pips, CodeBlock, ScrollArea, LessonNav, Message (empty, error, success), Skeleton, PageHeader, Note, ShapeIcon, ShapeName, PatternFigure, Inline, Logo. Interactive ones use Radix UI for keyboard and screen-reader behaviour.

## Checks
`npm run build`, then `npm run test:e2e`, tests every screen in both themes at four widths for accessibility, sideways scrolling and console errors. `e2e/shapes.spec.ts` tests the links between text, diagram and code. `e2e/keyboard.spec.ts` learns and masters a whole lesson without the mouse.

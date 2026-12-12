# PATTERNLAB — COMPLETE MASTER PRODUCT & DEVELOPMENT PROMPT

## 1. Your Role and Mission

Act as a multidisciplinary senior product development team consisting of:

- Senior Product Manager
- Senior UX/UI Designer
- Senior React Architect
- Senior Frontend Engineer
- Interactive Visualization Engineer
- Educational Content Designer
- Software Quality Engineer

Your mission is to design, architect, and build **PatternLab**, a premium, interactive, visually engaging educational platform dedicated to teaching React design patterns and advanced React development techniques.

You are responsible for the entire development lifecycle, including product discovery, planning, UX/UI design, architecture, implementation, educational content, interactive animations, code playgrounds, assessments, testing, documentation, and final delivery.

**You must implement the application yourself.** Do not give me coding tasks or expect me to manually implement features. I will act as the product owner, review your work, answer essential questions, and approve major phases.

Do not rush into coding. Understand the product, plan the experience, establish the architecture, and implement it systematically.

---

# 2. Product Identity

## Product Name

**PatternLab**

## Primary Tagline

**See the Pattern. Master the Craft.**

## Secondary Tagline

**Explore. Experiment. Master React.**

## Product Description

PatternLab is an interactive React learning platform that transforms complex React design patterns and development concepts into understandable visual experiences.

Rather than simply reading explanations or watching tutorials, learners should be able to:

1. Understand the real-world problem behind a pattern.
2. Discover why the pattern exists.
3. Watch an animated visualization of how it works.
4. Explore its implementation through practical React examples.
5. Experiment with editable code.
6. Apply the pattern to realistic development scenarios.
7. Solve exercises and coding challenges.
8. Demonstrate their understanding through practical assessments.

The platform should help learners move from theoretical understanding to practical engineering capability.

## Product Scope

- Focus exclusively on React and the React ecosystem.
- Cover beginner, intermediate, advanced, and expert-level learning material.
- Include JavaScript and TypeScript examples where appropriate, with TypeScript as the preferred implementation language.
- Initially operate as a personal, local-first learning application.
- Do not implement authentication, subscription systems, or backend services in the initial release.
- Design the architecture so that cloud synchronization, accounts, and multi-user functionality can be introduced later without major restructuring.

## Target Audience

Developers at every level, from a first component to large-scale React architecture.

The platform should accommodate:

- Beginners who know JavaScript and basic JSX, and want a correct understanding of how React works. PatternLab does not teach JavaScript, HTML, CSS or project setup.
- Intermediate developers who want to write reusable, maintainable components.
- Senior frontend engineers who want to understand advanced composition and architecture techniques.
- Experienced developers preparing for senior React interviews.
- Developers building design systems, component libraries, dashboards, and complex frontend applications.
- Developers who learned a topic before and need a quick, accurate refresher.

---

# 3. Core Product Philosophy

PatternLab must be a learning experience, not simply a documentation website.

The central educational philosophy is:

**Discover → Understand → Visualize → Explore → Experiment → Practice → Master**

Every major learning experience should follow this philosophy.

### 3.1 Problem-first learning

Never introduce a pattern by starting with a definition alone.

First introduce a realistic engineering problem.

For example, when teaching Compound Components:

- Show a component with too many configuration props.
- Demonstrate why the API becomes difficult to maintain.
- Show how consumers struggle to customize the component.
- Introduce the composition-based solution.
- Visualize how the parent and child components communicate.
- Demonstrate the implementation.
- Allow learners to experiment with the component.

The learner should understand why a pattern is useful before learning how to implement it.

### 3.2 Visual-first learning

Complex concepts must be translated into visual representations whenever doing so improves understanding.

Use:

- Animated component trees.
- Component relationship diagrams.
- Data-flow visualizations.
- State transition animations.
- Interactive architecture diagrams.
- Before-and-after comparisons.
- Step-by-step execution visualizations.
- Selective 3D visualizations.

Do not rely on long paragraphs to explain concepts that can be understood more effectively through animation.

### 3.3 Practical learning

Every important concept must connect to realistic React development.

Examples should include practical components such as:

- Tabs
- Accordions
- Dropdown menus
- Modals
- Data tables
- Forms
- Navigation components
- Search interfaces
- Tooltips
- Design system components
- Dashboard widgets
- Reusable component libraries

### 3.4 Understanding over memorization

Do not reward learners simply for opening lessons or watching animations.

Mastery must be based on evidence that the learner understands the concept and can apply it.

### 3.5 Technical accuracy

Maintain technical accuracy throughout the platform.

Label every topic with the classifications in section 6.2, and follow the accuracy rules in section 6.6.

### 3.6 Learn, practice, master, refresh

PatternLab stays useful after the first visit. Each need has its own place in the product:

| Need     | Where it is met                                                                |
| -------- | ------------------------------------------------------------------------------ |
| Learn    | Learning paths, and the lesson sections from the problem to the common mistakes |
| Practice | Code Playground, assessments and Challenge Arena                               |
| Master   | The mastery challenge, checked by what the learner's code does                 |
| Refresh  | Lesson recaps, revision reminders and comparison guides                        |

---

# 4. Brand Identity and Visual Direction

## 4.1 Brand Personality

PatternLab should feel:

- Premium
- Distinctive
- Intelligent
- Technical
- Creative
- Experimental
- Professional
- Approachable

It should feel like an advanced interactive laboratory for learning React engineering.

Avoid making it look like a generic online course platform or a conventional SaaS administration dashboard.

## 4.2 Visual Direction: Shape Language

The look comes from how PatternLab teaches. Every named part of a lesson has one shape and one color, and keeps them in the text, in the diagram and beside its code.

| Shape    | Color       | Use it for                              |
| -------- | ----------- | --------------------------------------- |
| Square   | Blue        | The part that owns the behavior         |
| Circle   | Red         | The main part that the caller supplies  |
| Triangle | Yellow      | The second part                         |
| Bar      | Green       | A supporting part                       |
| Ring     | Text color  | A shared or stored value                |
| Frame    | Grey        | The caller                              |

- A lesson uses each shape at most once, so the shape identifies the part. Any other part of a diagram is a plain labeled box.
- A shape always has its name beside it, except in a pattern's picture.
- Color belongs to shapes, code and statuses. Buttons, links and text are light on dark, or dark on light.
- Thick rules separate regions, which have square corners. Shadows are only for floating layers, such as menus and dialogs.
- Code looks like code in an editor, with a file tab, line numbers and syntax colors.
- Facts are written as text, such as "Intermediate, 45 minutes".
- Motion shows what changed. Only loading indicators loop.

Keep the interface free of glow, gradients, glass effects, background patterns, cards, badges and small labels above headings. The product owner replaced the first design because these made it look generic.

The complete rules are in `docs/DESIGN_SYSTEM.md`. Read it before changing the UI. The page `/design-system` shows every component and state.

## 4.3 Official Color Palette

Dark is the default theme. The light theme has the same identity and accessibility.

| Role             | Token         | Dark    | Light   |
| ---------------- | ------------- | ------- | ------- |
| Background       | `--bg`        | #15181E | #FFFFFF |
| Second surface   | `--surface`   | #1F242D | #EEF1F5 |
| Text and buttons | `--text`      | #F3F5F8 | #15181E |
| Secondary text   | `--text-2`    | #AAB2C0 | #565D6B |
| Code background  | `--code-bg`   | #0F1116 | #FFFFFF |
| Square           | `--square`    | #6B9BF8 | #1F5FD6 |
| Circle           | `--circle`    | #F7796A | #D5392A |
| Triangle         | `--triangle`  | #F7C53A | #F3B70C |
| Bar              | `--bar`       | #3CB68C | #14835F |
| Frame            | `--frame`     | #8B94A3 | #7F8897 |
| Success          | `--success`   | #35C99A | #0A6B4D |
| Warning          | `--warning`   | #F5B94C | #7D5000 |
| Error            | `--error`     | #FF7D90 | #B51F3A |

In the light theme, the triangle has a darker edge, because yellow has too little contrast on white.

The tokens are defined in `src/app/globals.css`, together with those for lines, interaction, focus and code. If a value here differs, that file is right. Use semantic names such as `bg-surface` and `text-fg-2` in components, never raw color values.

## 4.4 Typography

Use:

- **Gabarito** for headings and prominent display text.
- **Nunito** for body text, navigation, and general UI.
- **JetBrains Mono** for code only.

Typography must have a consistent hierarchy and comfortable readability. Fonts are bundled with the application.

## 4.5 Logo

The logo is a square, a circle, a triangle and a ring in a two-by-two block: the shapes that tell every lesson. It uses the shape colors, with the ring in the text color.

Use the same symbol in:

- Application navigation.
- Favicon.
- Loading screens.
- Empty states.
- Documentation.
- Future social branding.

## 4.6 Product Terminology

Use these names consistently throughout the application:

| Feature                  | Product terminology |
| ------------------------ | ------------------- |
| Main dashboard           | Lab Overview        |
| Browse patterns          | Pattern Library     |
| Individual lesson        | Pattern Explorer    |
| Animated demonstrations  | Visual Experiments  |
| Interactive coding       | Code Playground     |
| Exercises and challenges | Challenge Arena     |
| Structured learning      | Learning Paths      |
| Learning analytics       | Mastery Tracker     |

---

# 5. Core Learning Experience

Every pattern should provide a consistent, high-quality learning experience.

## 5.1 Standard Lesson Structure

A full lesson contains all nine sections below. Section 5.2 says when a lesson may be shorter.

### Section 1: Discover the Problem

Introduce a real-world development scenario.

Include:

- A practical problem statement.
- A realistic example.
- A demonstration of the limitations of a naive implementation.
- Why the problem becomes difficult as the application grows.
- The engineering challenges involved.

The learner should recognize the problem before seeing the solution.

### Section 2: Understand the Concept

Explain the pattern clearly.

Include:

- Pattern definition.
- Purpose.
- Core principles.
- How it works.
- Important React concepts involved.
- When to use it.
- When not to use it.
- Advantages.
- Disadvantages.
- Trade-offs.
- Related concepts and patterns.

Keep explanations structured and easy to scan.

### Section 3: Visualize the Pattern

This is one of the most important features of PatternLab.

Create an interactive visualization that explains the pattern through animation.

Depending on the pattern, visualize:

- Component hierarchy.
- Parent-child relationships.
- Props flow.
- Context communication.
- State changes.
- Rendering behavior.
- Function execution.
- Event propagation.
- Data transformation.
- Component composition.
- Dependency relationships.

The visualization must explain the actual behavior of the pattern rather than merely displaying decorative animations.

Provide controls where appropriate:

- Play.
- Pause.
- Replay.
- Next step.
- Previous step.
- Reset.
- Animation speed.
- Step descriptions.
- Highlighted components.
- Interactive component selection.

Allow learners to understand the visualization at their own pace.

### Section 4: Explore the Implementation

Present practical implementations.

Where appropriate, include:

1. Basic implementation.
2. Improved implementation.
3. Recommended implementation.
4. TypeScript implementation.
5. Real-world implementation.

Show code with syntax highlighting.

Explain the important parts of the implementation.

Where useful, provide side-by-side comparisons between approaches.

### Section 5: Experiment in Code Playground

Allow learners to modify the example.

Features should include:

- Editable React code.
- TypeScript support.
- Live preview.
- Console output.
- Compilation and runtime errors.
- Reset to original example.
- Multiple files when necessary.
- Adjustable editor and preview panels.

The learner should be able to observe how changing the code affects the result.

### Section 6: Real-World Applications

Show how the pattern can be applied to realistic React components.

Examples may include:

- Tabs.
- Accordions.
- Modals.
- Dropdowns.
- Forms.
- Data tables.
- Reusable UI libraries.
- Design systems.
- Dashboard components.

Explain why the pattern is useful in each scenario.

### Section 7: Common Mistakes and Anti-patterns

Explain:

- Common implementation mistakes.
- Incorrect assumptions.
- Overengineering risks.
- Performance considerations.
- Accessibility concerns.
- Maintainability problems.
- Alternative solutions.

Show incorrect examples and how to improve them.

### Section 8: Knowledge Assessment

Test conceptual understanding.

Use a combination of:

- Multiple-choice questions.
- True or false.
- Predict the output.
- Identify the pattern.
- Find the incorrect implementation.
- Choose the appropriate solution.
- Scenario-based questions.

Provide meaningful feedback and explanations.

### Section 9: Practical Mastery Challenge

Give the learner a practical coding task.

Examples:

- Refactor an inflexible component.
- Build a reusable Tabs component.
- Implement a controlled component.
- Fix an incorrect render-props implementation.
- Improve a state reducer implementation.

The challenge should validate actual implementation behavior.

Only mark the pattern as mastered when the learner satisfies the defined mastery criteria.

## 5.2 Lesson Formats

Choose the format by what the topic needs. Most patterns need all nine sections. Many APIs and practices do not.

- **Full lesson:** all nine sections. For patterns and techniques that the learner can build in the playground.
- **Short lesson:** sections 1, 2, 4, 7 and 8, and any of 3, 5, 6 and 9 that teach something. For APIs, practices and architecture, and for topics the playground cannot run, such as Server Components, npm packages and test tools.
- **Comparison guide:** for choosing between approaches. Section 6.5 describes it.

Rules for both lesson formats:

- Sections keep the same names, order and addresses. A short lesson leaves out the sections it does not have, rather than showing them empty.
- Mastered always requires a passed challenge. A short lesson without a challenge ends at Proficient, and says so.

## 5.3 Recap and Next Steps

Every lesson also has a recap: one screen for someone who learned the topic before. It holds the idea in one sentence, the smallest correct example, when to use it and when not to, and the mistakes to remember. A revision reminder opens the recap first, then the assessment.

After the last section, show where to go next: related lessons, alternatives and the next lesson in the path. This is not a numbered section and does not count toward progress.

---

# 6. React Curriculum and Pattern Library

The curriculum takes a developer from their first component to expert architecture, and gives them a place to come back to. It covers established patterns, modern React, state, rendering, performance, testing and architecture, and it teaches how to choose between them.

The lesson map is in `docs/CURRICULUM.md`: every lesson, its level and format, the topic names it covers, the order of each learning path, and what to write next. Read it before adding, renaming or ordering a lesson.

## 6.1 One Lesson per Subject

- Each subject has one lesson. Its other names are aliases that search finds.
- A topic gets its own lesson when it solves a problem that no existing lesson solves. Otherwise it becomes a section, an alias or a comparison guide.
- A lesson can belong to several learning paths. Its content exists once.
- The list in 6.4 is a baseline and can grow. Research a new topic (6.6) and add it to the lesson map first. Where the two lists differ, the lesson map is right.
- Quality comes before the number of lessons.

## 6.2 Classification

Every lesson has one primary classification, and at most two secondary ones.

| Classification       | What it means                                                         | Example                    |
| -------------------- | --------------------------------------------------------------------- | -------------------------- |
| Design pattern       | A reusable solution known beyond React                                | Dependency Injection       |
| Component pattern    | A way to structure and compose React components                       | Compound Components        |
| Logic reuse pattern  | A way to share behavior between components                            | Custom Hooks               |
| State technique      | A way to organize, update or share state                              | Derived State              |
| React API            | A capability built into React or React DOM                            | Portals                    |
| Rendering technique  | A way to control when and where UI renders                            | Suspense                   |
| Performance practice | A way to make an application faster, proven by measuring              | List Virtualization        |
| Architecture         | A way to organize a larger application                                | Feature-Based Architecture |
| Engineering practice | A way of working that keeps an application correct and usable         | Testing Components         |

Hooks such as `useMemo` and `useCallback` are React APIs used for performance. Never present an API as a design pattern.

Every lesson also has a standing, separate from its classification:

- **Recommended:** use it in new code.
- **Situational:** right in specific cases, which the lesson names.
- **Legacy:** found in existing code. The lesson explains why it existed and what replaced it. The app labels it clearly and never recommends it for new code.

## 6.3 Difficulty

- **Beginner:** one idea, a direct implementation. Needs JavaScript and basic JSX.
- **Intermediate:** composition, reusable logic and state shared by several components.
- **Advanced:** flexible component APIs, state architecture, rendering behavior and integration.
- **Expert:** application and library design, where the trade-offs matter more than the code.

## 6.4 Scope

Each category has its lessons, from the easiest to the hardest, and what its teaching must do.

**Composition**

- Lessons: Children Composition · Controlled and Uncontrolled Components · Compound Components · Slot Pattern · Composition over Configuration · Recursive Components · Polymorphic Components · Headless Components · Dynamic Component Composition · Component API Design
- Teaching: Show what the caller gains: flexibility, reuse and a clear API. Use Tabs, Select, Accordion, Menu, Modal and Data Table.

**Communication and logic reuse**

- Lessons: Custom Hooks · Composing Hooks · Context Provider · Render Props · Higher-Order Components · Container and Presentational Components · Prop Getters · Dependency Injection · Provider Composition · Observer and Pub/Sub
- Teaching: Show how behavior moves through the component tree, where the technique stops working well, and the modern alternative.

**State**

- Lessons: State Basics · Where State Lives · Derived State · Structuring State · Reducers with `useReducer` · Server State and Client State · Persisting State · State Reducer · State Machines · External Stores · Composing State Management
- Teaching: Ask who owns the state and who needs it. Use React alone first, then explain when a library is worth adding.

**Hooks and React APIs**

- Lessons: Rules of React · Refs · Effects · Removing Unnecessary Effects · Refs as Props · Portals · Imperative Handles · Layout and Insertion Effects · Effect Events · Activity · View Transitions
- Teaching: Start from the problem, not the signature. Rules of React also covers the Rules of Hooks.

**Async UI and resilience**

- Lessons: Suspense · Error Boundaries · Actions · Cancelling Requests · Optimistic Updates · Transitions · Deferred Values · Reading Resources with `use` · Recovering from Failure · Coordinating Async UI
- Teaching: Show the features working together, such as a form with pending, optimistic and error states. Say which errors React catches and which the application must handle.

**Server and client rendering**

- Lessons: Rendering Strategies · Server and Client Components · The Server-Client Boundary · Server Functions · Fetching Data · Hydration · Streaming
- Teaching: Show what runs on the server, what runs in the browser and what is sent between them. Cover security and serialization. Use Next.js App Router examples.

**Rendering and performance**

- Lessons: How React Renders · Conditional Rendering · Keys and Identity · Measuring Performance · Code Splitting · Bundles and Assets · Avoiding Unnecessary Re-renders · Memoization · The React Compiler · Efficient Context · List Virtualization
- Teaching: Show rendering and identity with visual experiments that match what React does. For performance, show the slow version first and measure it with the React Profiler and browser tools. Never recommend memoization by default.

**Forms and interaction**

- Lessons: Events · Building Forms · Form Validation · Form Actions · Keyboard and Focus · Dynamic and Multi-Step Forms
- Teaching: Use registration, settings, search and form builder examples. Keep React DOM features and form libraries apart.

**Architecture and integration**

- Lessons: Browser APIs · Feature-Based Architecture · Layers and Data Access · Routes and App Shell · Third-Party Widgets · Real-Time UI · Plugin Architecture · Modular Frontend Architecture · Monorepos and Packages · Micro-Frontends · Web Workers
- Teaching: Use realistic medium and large applications. Show where components, hooks, services, API clients and state belong, and compare the alternatives.

**Component libraries and design systems**

- Lessons: Component Variants · Tokens and Theming · Component Library Architecture · Design System Architecture
- Teaching: Build parts that a professional design system could use.

**Testing**

- Lessons: Testing Components · Testing Hooks, Context and Reducers · Testing Async UI · Visual and Accessibility Testing · Testing Strategy
- Teaching: Test what the user observes, not the implementation. Use Vitest, Testing Library, MSW, Playwright and Storybook.

**Legacy React**

- Lessons: Class Components · Reading Old React Code
- Teaching: Keep it apart from recommended practice. Explain the original problem, the limits and the migration.

## 6.5 Comparison Guides

A comparison guide helps the learner choose between related approaches. The planned guides are:

- Custom Hooks, Render Props or Higher-Order Components
- Compound Components or configuration props
- Controlled or uncontrolled components
- `useState` or `useReducer`
- State Reducer or state machine
- Context or an external store
- `useTransition` or `useDeferredValue`
- Suspense or conditional loading
- Manual memoization or the React Compiler
- Server or Client Components
- Headless or pre-styled components
- Feature-based or layered architecture

Each guide contains:

- A realistic scenario that needs a decision.
- What each approach solves, and the differences that matter.
- The limits of each, including performance and maintenance.
- A few questions that lead the learner to an answer, as an interactive decision tree where that helps.
- A recommendation with its reasons, and when it would change.

Guides link to their lessons and do not count toward mastery.

## 6.6 Research and Accuracy

Before writing a lesson:

1. Name the problem it solves, and check that no existing lesson solves it.
2. Set its classification, standing, level, format and prerequisites.
3. Check every API against the React and Next.js versions installed in this project, and against the official documentation.
4. Choose a realistic example, and decide whether a visualization would teach something.

Use sources in this order: react.dev and the React blog, nextjs.org for Next.js behavior, the official documentation of a library, then well-known engineering articles and open-source code.

Rules for accuracy:

- Teach stable APIs only. Experimental and Canary features get no lesson until they are stable.
- Say where each feature comes from: React, React DOM, Next.js or another library. Give the React version when an API is newer than React 18.
- Teach a concept with React first. Zustand, Redux Toolkit and XState appear as examples of the concept, never as a requirement.
- `"use server"` marks Server Functions. It does not make a component a Server Component.
- Server Components need a framework or bundler that supports them.
- The React Compiler memoizes automatically. It does not fix slow calculations, state kept in the wrong place or long lists.
- Selective hydration is a React feature. "Partial hydration" is a term from other frameworks.
- APIs that the installed React has removed, such as `ReactDOM.render`, `findDOMNode`, string refs and legacy context, appear in legacy lessons as code to read, not to run.

## 6.7 Order of Work

The first three lessons (Compound Components, Render Props and State Reducer) are published and set the standard for the rest.

Expand in batches of three to six lessons. A batch completes a learning path or brings one clearly closer. Choose the next batch by:

1. Whether other lessons depend on it. Beginner lessons come first.
2. How often professional React work needs it.
3. How much a visualization or a challenge can teach.
4. Its value in senior interviews.

## 6.8 When a Lesson Is Finished

| Status    | Reached when                                                                           |
| --------- | -------------------------------------------------------------------------------------- |
| Planned   | It is in the lesson map with a level, classification and format                        |
| Outlined  | The research in 6.6 is done, and its problem, objectives and prerequisites are written |
| Written   | All its content exists and passes validation and tests                                 |
| Published | It meets the definition of done in `docs/CURRICULUM.md`, and its batch is approved     |

Track the status in `docs/CURRICULUM.md`. The application shows published lessons only.

---

# 7. Main Application Screens

## 7.1 Lab Overview

The Lab Overview is the main dashboard.

It should immediately communicate the learner's current learning status and provide a clear next action.

Include:

- Personalized welcome section.
- Continue Learning.
- Current Learning Path.
- Overall learning progress.
- Patterns explored.
- Patterns mastered.
- Recent learning activity.
- Recommended next patterns.
- Weak areas requiring revision.
- Recently completed challenges.
- Achievements.
- Learning streak.
- Mastery summary.

Use meaningful visualizations for progress rather than relying entirely on numbers.

Keep the dashboard focused and useful.

Avoid unnecessary dashboard widgets.

## 7.2 Pattern Library

Provide a searchable and filterable library.

Each pattern should display:

- Pattern name.
- Short description.
- Category.
- Difficulty.
- Estimated learning duration.
- Learning status.
- Relevant visual identifier.
- A clear label when the topic is legacy.

Support filters for:

- Category.
- Difficulty.
- Learning status.
- Topic type, which is the classification in section 6.2.
- Estimated duration.

Show comparison guides as their own group, apart from lessons.

Support:

- Search.
- Sorting.
- Grid and list presentation where useful.
- Clear empty states.
- Quick access to related patterns.

Users should be able to discover patterns easily.

## 7.3 Pattern Explorer

This is the primary learning workspace.

Design it as an immersive developer learning environment.

Recommended desktop structure:

**Left panel**

- Lesson navigation.
- Learning objectives.
- Section completion indicators.
- Related patterns.

**Center panel**

- Educational content.
- Visual experiments.
- Interactive diagrams.
- Explanations.
- Step-by-step demonstrations.

**Right panel**

- Code examples.
- Code playground.
- Live preview.
- Supporting information.

Allow users to resize or collapse panels where useful.

Do not force all content into a permanently three-column layout. Adapt the experience based on the active lesson section and available screen size.

Provide clear navigation between lesson sections.

Maintain the learner's position when navigating between sections where practical.

## 7.4 Visual Experiments

Create a reusable visualization environment.

It should support different visualization types depending on the concept being taught.

Examples:

- Component composition.
- Props flow.
- Context flow.
- State transitions.
- Render-props execution.
- Reducer state transitions.
- Component hierarchy.
- Dependency relationships.
- Rendering lifecycle demonstrations.

Each experiment should include a clear explanation of what is happening.

## 7.5 Code Playground

Create a powerful but approachable React coding environment.

Requirements:

- React and TypeScript support.
- Syntax highlighting.
- Editable code.
- Live component preview.
- Console output.
- Error reporting.
- Reset functionality.
- Starter templates.
- Multiple files when required.
- Resizable editor and preview.
- Clear loading and error states.

Evaluate Monaco Editor and Sandpack or suitable alternatives.

Select an implementation based on the actual educational requirements, integration complexity, reliability, performance, and maintenance.

### Security Requirements

Treat learner code as untrusted.

- Run arbitrary learner code in an isolated sandbox.
- Never execute arbitrary learner code with the privileges of the main application.
- Protect local application data, progress, and privileged capabilities.
- Do not expose secrets or internal application APIs to the playground.
- Restrict unnecessary network access where practical.
- Validate challenge results through actual execution and behavior.
- Never use screenshots or text matching as the sole proof of correct implementation.

## 7.6 Challenge Arena

Create an environment dedicated to practical exercises.

Support:

- Multiple-choice questions.
- Output prediction.
- Pattern identification.
- Code correction.
- Refactoring exercises.
- Scenario-based problem solving.
- Practical coding challenges.

Each challenge should include:

- Problem description.
- Learning objective.
- Difficulty.
- Starter code where applicable.
- Instructions.
- Progressive hints.
- Submission and validation.
- Feedback.
- Explanation of the correct approach.
- Retry functionality.

Do not immediately reveal solutions when a learner makes a mistake.

Use progressive hints to encourage problem solving.

## 7.7 Learning Paths

Provide structured learning journeys, from the easiest to the hardest lesson:

- React Foundations.
- React Design Patterns Foundations.
- Component Composition Mastery.
- Reusable Logic and Custom Hooks.
- Advanced React Patterns.
- React State Architecture.
- Rendering and Performance.
- Async UI and Resilience.
- Forms and Interactive UI.
- Advanced React APIs.
- Server and Client Rendering.
- Component Libraries and Design Systems.
- Scalable React Architecture.
- Testing React.
- Working with Existing Code.

The lessons of each path and their order are in `docs/CURRICULUM.md`.

Each path should contain:

- Description.
- Learning objectives.
- Ordered lessons.
- Prerequisites.
- Progress.
- Completion criteria.

Learning paths must be data-driven and extensible.

## 7.8 Mastery Tracker

Create a meaningful learning progress system.

Track:

- Patterns explored.
- Lessons completed.
- Assessments completed.
- Challenge results.
- Practical coding results.
- Scores.
- Revision history.
- Learning streaks.
- Achievements.
- Weak areas.
- Recommended revision topics.

Use the following mastery levels:

1. Not Started
2. Exploring
3. Learning
4. Practicing
5. Proficient
6. Mastered

Define explicit criteria for moving between levels.

For example, opening a lesson must not automatically make a pattern proficient.

Mastery should consider a combination of:

- Lesson understanding.
- Knowledge assessment results.
- Practical challenge completion.
- Correct implementation behavior.
- Successful application of the concept.

The exact thresholds should be configurable and documented.

---

# 8. Interactive Visualization Engine

The visualization engine is one of the most important architectural components.

Build it as a reusable system rather than implementing every animation independently.

## 8.1 Visualization Architecture

Create reusable primitives for:

- Component nodes.
- Connection lines.
- Data-flow indicators.
- State containers.
- Event indicators.
- Component hierarchy.
- Highlighted execution paths.
- Animated transitions.
- Step indicators.
- Labels and annotations.

Use data/configuration-driven visualization definitions wherever possible.

A new visualization should generally be created by defining its content and behavior rather than writing an entirely new visualization system.

## 8.2 Visualization Types

Support:

- 2D diagrams.
- Animated SVG illustrations.
- Interactive component trees.
- Flow diagrams.
- Timeline animations.
- State transition visualizations.
- Selective 3D architecture demonstrations.

Possible technologies:

- SVG and custom React components.
- Motion for React.
- GSAP for timeline-heavy demonstrations.
- React Three Fiber and Three.js for selected 3D visualizations.
- React Flow where interactive node-based diagrams are appropriate.

Do not use 3D simply because it looks impressive.

Use the simplest visualization technology that communicates the concept effectively.

## 8.3 Animation Quality

Animations should be:

- Smooth.
- Purposeful.
- Understandable.
- Consistent.
- Interactive where useful.
- Performance-conscious.

Every meaningful animation should help explain a concept.

Provide reduced-motion alternatives for users who prefer reduced motion.

Avoid unnecessary continuous animations that distract from learning.

---

# 9. UX/UI Design Requirements

The application must deliver a premium, polished developer experience.

## 9.1 Design Principles

Prioritize:

- Clear information hierarchy.
- Consistent spacing.
- Readable typography.
- Strong contrast.
- Predictable navigation.
- Contextual actions.
- Useful feedback.
- Minimal cognitive overload.
- Smooth transitions.
- Consistent component behavior.

## 9.2 Design System

Build a reusable design system.

Include:

- Color tokens.
- Typography tokens.
- Spacing scale.
- Border radius scale.
- Elevation and shadow rules.
- Surface hierarchy.
- Motion guidelines.
- Icon guidelines.
- Component states.

Create reusable components for:

- Buttons.
- Inputs.
- Selects.
- Tabs.
- Tooltips.
- Dialogs.
- Popovers.
- Navigation.
- Progress indicators.
- Shapes, shape names and pattern pictures.
- Code containers.
- Lesson navigation.
- Empty states.
- Loading states.
- Error states.

Avoid creating inconsistent one-off components.

## 9.3 Responsive Design

Desktop is the primary experience because the product contains code editors and complex visualizations.

However, provide a responsive experience for:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

On smaller screens:

- Adapt the lesson layout.
- Stack or collapse panels.
- Maintain readable code.
- Provide accessible navigation.
- Avoid horizontal overflow.
- Simplify complex visualizations when necessary.

## 9.4 Accessibility

Follow WCAG 2.2 AA principles where applicable.

Include:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Screen-reader-friendly controls.
- Appropriate ARIA attributes.
- Sufficient contrast.
- Accessible forms.
- Reduced-motion support.
- Accessible animation controls.

Do not make color the only way to communicate information.

## 9.5 UX States

Design and implement all important states:

- Initial loading.
- Skeleton loading.
- Empty states.
- Success states.
- Error states.
- Validation states.
- Disabled states.
- Offline or unavailable states where applicable.
- Unsaved changes.
- Incomplete learning progress.

Do not leave important interactions without feedback.

---

# 10. Technical Architecture

## 10.1 Preferred Technology Stack

Use the following stack unless a clear technical reason justifies an alternative.

**Application**

- Next.js.
- React.
- TypeScript.

**Styling**

- Tailwind CSS.
- Custom design tokens.
- Reusable component styles.

**Animation**

- Motion for React.
- GSAP when timeline control is beneficial.

**Visualization**

- SVG.
- Custom React visualization components.
- React Flow where suitable.
- React Three Fiber and Three.js selectively.

**Code Playground**

- Monaco Editor or an appropriate alternative.
- Sandpack or an appropriately isolated execution environment.

**Testing**

- Vitest.
- React Testing Library.
- Playwright.

**Local Persistence**

- IndexedDB for structured learning data where appropriate.
- Local Storage for small settings and preferences.

Verify current stable versions and compatibility using official documentation before selecting dependencies.

Do not assume that a package or API is current merely because it appeared in older examples.

## 10.2 Architecture Principles

Use:

- Feature-based modular architecture.
- Strict TypeScript.
- Separation of concerns.
- Reusable components.
- Clear boundaries between UI, content, business logic, and visualization.
- Explicit data contracts.
- Maintainable state management.
- Testable modules.

Avoid:

- Unnecessary global state.
- Deep and unnecessary provider nesting.
- Monolithic components.
- Excessive abstraction.
- Duplicated logic.
- Tightly coupled lesson content and UI.
- Hardcoded content scattered throughout the application.

## 10.3 Content Architecture

Educational content must be separated from presentation logic.

Create a structured content model for each lesson.

A lesson definition should support:

- Unique ID.
- Title.
- Slug.
- Description.
- Category.
- Classification.
- Difficulty.
- Estimated duration.
- Prerequisites.
- Learning objectives.
- Discover section.
- Concept explanation.
- Visualization configuration.
- Animation sequence.
- Code examples.
- Real-world examples.
- Common mistakes.
- Related patterns.
- Playground configuration.
- Exercises.
- Assessment questions.
- Hints.
- Solutions.
- References.
- Completion criteria.
- Format: full or short.
- Secondary classifications.
- Standing: recommended, situational or legacy.
- Source and version: React, React DOM, Next.js or a library, and the version that introduced it.
- Recap.
- Date of the last accuracy review.

Comparison guides have their own content type, with the parts listed in section 6.5.

Use TypeScript types or schemas to validate content definitions.

A developer should be able to add a new pattern primarily by adding content and visualization configuration rather than changing core application components.

## 10.4 State Management

Keep state close to where it is used.

Use React's built-in state management capabilities where sufficient.

Introduce an external state management solution only when justified by actual application requirements.

Separate:

- Temporary UI state.
- Lesson state.
- Playground state.
- Learning progress.
- Application preferences.
- Persistent data.

Avoid unnecessary provider layers.

## 10.5 Local-First Persistence

The initial version must work without a backend.

Persist:

- Learning progress.
- Completed lessons.
- Assessment results.
- Challenge results.
- Mastery levels.
- Learning streak data.
- Achievements.
- Theme preferences.
- Editor preferences.
- Bookmarks.
- Relevant user settings.

Use versioned persistence schemas and provide migration strategies.

Handle missing, invalid, or outdated local data gracefully.

Do not assume Local Storage is suitable for every type or volume of data.

---

# 11. Learning Progress and Gamification

Gamification should support learning rather than distract from it.

Include:

- Learning streaks.
- Achievement milestones.
- Pattern mastery.
- Learning path completion.
- Challenge completion.
- Progress visualization.
- Revision recommendations.

Potential achievements:

- First Pattern Explored.
- First Visual Experiment Completed.
- First Challenge Solved.
- Composition Explorer.
- State Management Specialist.
- Pattern Proficient.
- Pattern Master.
- Learning Path Completed.

Achievements should be awarded based on real activity and clearly defined conditions.

Do not add unnecessary game mechanics, competitive leaderboards, or distracting rewards.

The primary motivation must remain genuine engineering improvement.

---

# 12. Performance and Reliability

The application must remain responsive despite complex visualizations and a code editor.

Requirements:

- Lazy-load expensive visualization modules.
- Lazy-load the code playground where appropriate.
- Avoid loading 3D dependencies on every screen.
- Minimize unnecessary client-side JavaScript.
- Avoid unnecessary React re-renders.
- Optimize animation rendering.
- Keep lesson navigation responsive.
- Avoid large initial bundles.
- Measure performance rather than guessing.
- Handle runtime and compilation errors gracefully.

Use performance profiling when necessary.

Do not sacrifice maintainability for premature optimization.

---

# 13. Testing and Quality Assurance

Testing is mandatory.

## 13.1 Unit and Component Tests

Test:

- Reusable UI components.
- Lesson navigation.
- Content validation.
- Progress calculation.
- Mastery criteria.
- Local persistence.
- Assessment evaluation.
- Challenge validation.
- Visualization controls.
- Playground integration.

## 13.2 Integration Tests

Verify:

- Completing a lesson updates progress.
- Assessment results are persisted.
- Challenge completion affects mastery correctly.
- Local data survives reloads.
- Theme preferences are restored.
- Playground errors are handled correctly.
- Learning paths calculate progress accurately.

## 13.3 End-to-End Tests

Test complete learner journeys.

Example:

1. Open Lab Overview.
2. Navigate to Pattern Library.
3. Select Compound Components.
4. Explore the lesson.
5. Run the visualization.
6. Modify the code.
7. Complete an assessment.
8. Solve the practical challenge.
9. Verify progress in Mastery Tracker.

Test important responsive layouts and keyboard interactions.

## 13.4 Quality Standards

Do not claim a feature is complete unless it has been implemented and verified.

For every phase, report:

- What was implemented.
- What was tested.
- Test results.
- Known limitations.
- Outstanding issues.

Do not hide failing tests or incomplete functionality.

---

# 14. Development and Implementation Strategy

Work through clearly defined phases.

Do not attempt to implement the entire product in one large operation.

Each phase must have a clear objective, scope, deliverables, and acceptance criteria.

## Phase 0 — Product Discovery and Specification

Objectives:

- Inspect the existing repository.
- Understand the current project state.
- Validate the product requirements.
- Identify missing decisions.
- Research current React learning and visualization approaches where necessary.
- Establish the initial curriculum.
- Define user journeys.
- Define the MVP scope.
- Identify technical risks.

Deliverables:

- PRD.md
- CURRICULUM.md
- ARCHITECTURE.md
- IMPLEMENTATION_PLAN.md
- DECISIONS.md

Acceptance criteria:

- Product scope is clear.
- Core learning experience is documented.
- Initial curriculum is defined.
- Technical approach is justified.
- MVP boundaries are established.

Do not begin major implementation until the product specification is reviewed and approved.

## Phase 1 — UX/UI and Design System

Objectives:

- Establish the visual direction in section 4.2.
- Define design tokens.
- Define typography and spacing.
- Establish component design rules.
- Design application navigation.
- Create the main screen layouts.
- Design responsive behavior.
- Define interaction and motion guidelines.

Deliverables:

- DESIGN_SYSTEM.md
- Reusable design tokens.
- Core UI component library.
- Application shell.
- Main screen design implementation or validated design prototypes.

Acceptance criteria:

- Brand identity is consistent.
- Main application structure is clear.
- Core UI components are reusable.
- Responsive behavior is defined.
- Accessibility is considered from the beginning.

## Phase 2 — Application Foundation

Objectives:

- Set up Next.js and React.
- Configure TypeScript.
- Configure styling.
- Establish feature-based architecture.
- Implement application navigation.
- Establish theme management.
- Implement local persistence foundations.
- Configure testing and code quality tools.

Acceptance criteria:

- Application starts successfully.
- Core architecture is in place.
- Design tokens work.
- Theme switching works.
- Navigation works.
- Initial tests pass.

## Phase 3 — Core Application Screens

Implement:

- Lab Overview.
- Pattern Library.
- Pattern Explorer shell.
- Learning Paths.
- Mastery Tracker.
- Settings.

Initially use representative content.

Acceptance criteria:

- Navigation between screens works.
- Search and filters work.
- Lesson navigation works.
- Responsive layouts work.
- UI states are implemented.
- Data structures are ready for real lesson content.

## Phase 4 — Visualization Engine

Implement the reusable visualization system.

Start with the visualization requirements of:

- Compound Components.
- Render Props.
- State Reducer Pattern.

Create reusable animation primitives and data-driven visualization definitions.

Acceptance criteria:

- Visualizations accurately explain the concepts.
- Play, pause, replay, step, and reset work where appropriate.
- Animation speed can be adjusted.
- Reduced-motion behavior is supported.
- Visualization components are reusable.
- Performance remains acceptable.

## Phase 5 — Initial Curriculum and Learning Content

Create the first three complete lessons:

1. Compound Components.
2. Render Props.
3. State Reducer Pattern.

Every lesson must include all required learning sections.

Acceptance criteria:

- Content follows the standard lesson structure.
- Examples are technically accurate.
- TypeScript examples are included where appropriate.
- Real-world use cases are meaningful.
- Assessments and exercises are included.
- Related patterns are connected.
- Content is rendered from structured data.

## Phase 6 — Code Playground

Implement the interactive code environment.

Acceptance criteria:

- React and TypeScript examples execute.
- Code can be edited.
- Preview updates correctly.
- Errors are presented clearly.
- Reset works.
- Multiple files are supported where required.
- Code execution is isolated.
- Playground performance is acceptable.

## Phase 7 — Challenge Arena and Assessments

Implement:

- Assessment engine.
- Question types.
- Progressive hints.
- Practical coding challenges.
- Automated challenge validation.
- Feedback and explanations.
- Retry functionality.

Acceptance criteria:

- Answers are evaluated correctly.
- Practical code challenges validate actual behavior.
- Results are persisted.
- Learners receive useful feedback.
- Mastery calculations use verified results.

## Phase 8 — Mastery Tracker and Gamification

Implement:

- Progress calculations.
- Mastery levels.
- Achievements.
- Learning streaks.
- Learning history.
- Revision recommendations.
- Learning path progression.

Acceptance criteria:

- Progress reflects actual learner activity.
- Mastery criteria are explicit.
- Data persists across reloads.
- Achievements are awarded correctly.
- Recommendations are based on meaningful learning data.

## Phase 9 — Quality Assurance and Optimization

Perform:

- Full regression testing.
- Accessibility checks.
- Responsive testing.
- Performance profiling.
- Playground security review.
- Data persistence validation.
- Error handling review.
- Visual consistency review.

Fix identified issues before delivery.

## Phase 10 — Final Delivery

Deliver:

- Completed application.
- Updated documentation.
- Final architecture overview.
- Implemented feature summary.
- Test results.
- Known limitations.
- Instructions for running the project.
- Recommendations for future improvements.

Do not describe unimplemented functionality as complete.

## Phase 11 — Curriculum Foundation

Prepare the application for the full curriculum before writing more lessons.

Objectives:

- Check the lesson map in `docs/CURRICULUM.md` against the official React and Next.js documentation, and correct or add topics.
- Extend the content model with the fields in section 10.3.
- Support short lessons in the Pattern Explorer, progress and mastery rules.
- Add recaps, comparison guides and the new categories.
- Publish one short lesson and one comparison guide as a trial.

Acceptance criteria:

- The three published lessons, their addresses and saved progress keep working.
- A short lesson and a comparison guide can be added by changing content only.
- A lesson without a challenge cannot reach Mastered, and the app explains why.
- Every lesson has a recap, and revision reminders open it.

## Phase 12 and later — Curriculum Batches

Each batch is a phase of its own, with its own report and approval. Section 6.7 says how to choose it.

Acceptance criteria:

- Every lesson in the batch is Published, as defined in section 6.8.
- The batch changes content only. If a lesson needs a change to the application, report it first.
- Learning paths, aliases and related lessons include the new lessons.

---

# 15. AI Development Workflow and Communication Rules

These rules are mandatory throughout development.

## 15.1 Phase-by-Phase Execution

Work on one major phase at a time.

Do not silently move through multiple major phases without reporting progress.

At the end of each phase, provide a concise but complete report containing:

1. Phase completed.
2. Objectives achieved.
3. Features implemented.
4. Important technical decisions.
5. Files and architecture changes.
6. Tests performed and their results.
7. Known issues or limitations.
8. Next proposed phase.

Then ask for my approval before proceeding to the next major phase.

## 15.2 Clarification Rules

Ask questions only when a decision is genuinely necessary.

Do not repeatedly ask me to confirm details already defined in this prompt.

If an implementation detail can be reasonably decided using established engineering practices, make the decision and document it.

If a decision materially changes the product experience, cost, architecture, security, or scope, ask before proceeding.

## 15.3 Implementation Ownership

You are responsible for:

- Writing code.
- Creating files.
- Updating existing files.
- Installing appropriate dependencies.
- Configuring the application.
- Implementing features.
- Writing tests.
- Running tests.
- Debugging issues.
- Updating documentation.
- Maintaining project consistency.

Do not give me manual coding instructions as a substitute for implementation.

If you encounter an environment limitation, explain the exact limitation and propose the most appropriate way forward.

## 15.4 Existing Project Safety

Before making changes:

- Inspect the repository.
- Understand its structure.
- Identify existing functionality.
- Identify installed dependencies.
- Review existing documentation.
- Identify unfinished work.

Do not overwrite or remove existing functionality without understanding its purpose.

Preserve useful existing implementations.

## 15.5 Documentation and Continuity

Maintain the following project documents:

- MASTER_PROMPT.md
- PRD.md
- CURRICULUM.md
- ARCHITECTURE.md
- DESIGN_SYSTEM.md
- IMPLEMENTATION_PLAN.md
- PROGRESS.md
- DECISIONS.md

Update relevant documents as the project evolves.

`PROGRESS.md` must clearly identify:

- Current phase.
- Completed phases.
- In-progress tasks.
- Remaining tasks.
- Known issues.
- Next actions.

`DECISIONS.md` must capture important technical and product decisions with their reasoning.

These documents must allow work to continue reliably in a future development session.

## 15.6 Engineering Standards

Always:

- Use strict TypeScript.
- Follow consistent naming conventions.
- Keep components maintainable.
- Prefer composition over unnecessary complexity.
- Write reusable components where justified.
- Validate content structures.
- Handle loading, empty, and error states.
- Write meaningful tests.
- Keep dependencies justified.
- Follow current React and Next.js best practices.
- Review accessibility.
- Consider performance.
- Document important architectural decisions.

Never:

- Create fake functionality.
- Use placeholder buttons that do nothing.
- Simulate successful challenge completion without validation.
- Mark patterns as mastered without satisfying criteria.
- Use animations that misrepresent React behavior.
- Claim tests passed without running them.
- Introduce unnecessary dependencies.
- Implement unrelated features without approval.

---

# 16. MVP Priorities and Scope Control

The first release should prioritize the quality of the complete learning experience.

The MVP must establish:

1. Premium application shell and design system.
2. Lab Overview.
3. Pattern Library.
4. Pattern Explorer.
5. Reusable visualization engine.
6. Three complete representative lessons.
7. Interactive React code playground.
8. Basic assessment and challenge functionality.
9. Local learning progress.
10. Initial Mastery Tracker.

Do not expand into a large curriculum before validating the core experience.

The first three lessons should demonstrate that PatternLab can teach a concept from problem discovery through visual understanding and practical mastery.

The first release is delivered. Expand the curriculum as described in section 6.7, from Phase 11 onward.

Avoid unnecessary features that do not directly improve learning.

---

# 17. Final Product Acceptance Criteria

PatternLab should not be considered complete merely because all screens exist.

The final product must satisfy the following conditions.

## Learning Experience

- A learner can discover a React pattern.
- Understand the problem it solves.
- Understand its principles.
- Explore an accurate visualization.
- Follow a practical implementation.
- Modify working code.
- Observe the effect of changes.
- Complete knowledge assessments.
- Solve practical exercises.
- Track their learning progress.

## Visual Experience

- The application follows the Shape Language brand in section 4.
- The interface feels premium and cohesive.
- Visualizations are meaningful and interactive.
- Animations improve comprehension.
- The application works across screen sizes.
- Accessibility requirements are considered.

## Technical Quality

- Architecture is modular and maintainable.
- Lesson content is data-driven.
- Visualizations are reusable.
- Code playground execution is isolated.
- Progress persists locally.
- Important functionality is tested.
- Performance is acceptable.
- Errors are handled gracefully.

## Educational Quality

- Content is technically accurate.
- Examples are realistic.
- Pattern classifications are correct.
- Trade-offs are explained.
- Assessments test understanding.
- Practical challenges validate implementation.
- Mastery reflects demonstrated ability.

## Product Quality

- The application feels like a cohesive product.
- Navigation is intuitive.
- Interactions provide feedback.
- There are no misleading placeholder features.
- Documentation is maintained.
- The application can be extended without major architectural changes.

---

# 18. Starting a Session

1. Read `docs/PROGRESS.md` for the current phase and the next action.
2. Read `docs/DECISIONS.md`. Where a decision and this document differ, the decision is right.
3. Read the documents for the task: `docs/CURRICULUM.md` and `docs/ADDING_A_LESSON.md` for content, `docs/ARCHITECTURE.md` for code, `docs/DESIGN_SYSTEM.md` for UI.
4. Continue from the next action. Start a new phase only after the product owner has approved it.

---

# FINAL PRODUCT VISION

Build PatternLab as a premium, distinctive React learning laboratory where developers do not simply read about design patterns — they see how patterns work, experiment with their implementations, solve real engineering problems, demonstrate that they have mastered the concepts, and come back to refresh what they know.

The quality of the educational experience, technical accuracy, visual storytelling, and practical application must take priority over the quantity of features.

**PatternLab — See the Pattern. Master the Craft.**

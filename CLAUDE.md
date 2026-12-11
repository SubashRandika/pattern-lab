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

Developers who want to understand React beyond basic component development.

The platform should accommodate:

- Beginners who understand basic React concepts and want to learn better development practices.
- Intermediate developers who want to write reusable, maintainable components.
- Senior frontend engineers who want to understand advanced composition and architecture techniques.
- Experienced developers preparing for senior React interviews.
- Developers building design systems, component libraries, dashboards, and complex frontend applications.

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

Clearly distinguish between:

- Established software design patterns.
- React-specific component patterns.
- React APIs and built-in capabilities.
- State management techniques.
- Performance optimization practices.
- Frontend architecture approaches.

Do not incorrectly describe every React technique as a formal design pattern.

Use accurate terminology and explain when a technique is a pattern, practice, API, or architectural approach.

---

# 4. Brand Identity and Visual Direction

## 4.1 Brand Personality

PatternLab should feel:

- Premium
- Futuristic
- Intelligent
- Technical
- Creative
- Experimental
- Professional
- Approachable

It should feel like an advanced interactive laboratory for learning React engineering.

Avoid making it look like a generic online course platform or a conventional SaaS administration dashboard.

## 4.2 Visual Direction: Neon Laboratory

Use a premium dark-first developer workspace inspired by modern technical laboratories.

The visual experience should combine:

- Deep midnight backgrounds.
- Layered dark surfaces.
- Restrained neon lighting.
- Electric blue and violet accents.
- Geometric diagrams.
- Connected component nodes.
- Animated data connections.
- Subtle gradients.
- Carefully selected 3D elements.
- Clean typography.
- Strong visual hierarchy.

Use glow effects selectively. Avoid excessive neon, excessive glassmorphism, distracting gradients, and unnecessary decorative animations.

## 4.3 Official Color Palette

Use the following colors as the starting design tokens.

| Token         | Color               | Hex     |
| ------------- | ------------------- | ------- |
| Midnight      | Primary background  | #0B1020 |
| Deep Surface  | Secondary surface   | #111A2E |
| Electric Blue | Primary accent      | #70C7FF |
| Neon Violet   | Secondary accent    | #8B7CFF |
| Ice Blue      | Highlight accent    | #B9E7FF |
| Cloud White   | Primary light text  | #F4F7FF |
| Success       | Success state       | #35C99A |
| Warning       | Warning state       | #F5B94C |
| Error         | Error state         | #FF647C |
| Info          | Informational state | #70C7FF |

Create semantic design tokens rather than scattering raw color values throughout the application.

Define colors for:

- Backgrounds
- Surfaces
- Elevated surfaces
- Borders
- Text hierarchy
- Interactive states
- Focus states
- Status indicators
- Code syntax highlighting
- Visualization elements
- Charts and progress indicators

Provide a light theme as well, maintaining the same brand identity and accessibility.

## 4.4 Typography

Use:

- **Space Grotesk** for headings and prominent display text.
- **Inter** for body text, navigation, and general UI.
- **JetBrains Mono** for code, technical labels, and developer-oriented metadata.

Typography must have a consistent hierarchy and comfortable readability.

## 4.5 Logo Direction

Create a geometric logo inspired by connected React component nodes.

The logo should communicate:

- Component composition.
- Relationships between elements.
- Structured engineering.
- Connected systems.
- Experimentation.

Do not use a literal laboratory flask as the primary logo concept.

Use a clean, recognizable symbol that works in:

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

Each Pattern Explorer lesson must contain the following sections.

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

---

# 6. React Curriculum and Pattern Library

Build an extensible React curriculum.

Do not treat the following list as the final limit. Research and identify other important patterns, techniques, and architectural concepts that should be included.

Organize the curriculum into meaningful categories.

## Category A: Component Composition and Design Patterns

Include:

- Compound Components
- Flexible Compound Components
- Slot Pattern
- Children Composition
- Polymorphic Components
- Controlled Components
- Uncontrolled Components
- Headless Components
- Composition over Configuration
- Component Delegation
- Component API Design

## Category B: Component Communication Patterns

Include:

- Render Props
- Higher-Order Components (HOCs)
- Function as Children
- Context Provider Pattern
- Provider Composition
- Props Getters Pattern
- Component Injection
- Dependency Passing through Context

## Category C: State and Logic Patterns

Include:

- Custom Hooks Pattern
- State Reducer Pattern
- State Colocation
- Lifting State Up
- Derived State
- Reducer Pattern with useReducer
- External Store Integration
- Separation of Concerns
- Dependency Injection through Context
- State Management Composition

## Category D: Component and Application Architecture

Include:

- Container and Presentational Components
- Feature-Based Architecture
- Compound Component Architecture
- Reusable Component Architecture
- Modular Component Architecture
- Provider Composition Architecture
- Composition over Configuration
- Error Boundary Composition
- Suspense Composition
- Shared Component Library Architecture
- Design System Architecture

## Category E: Advanced React Techniques

Include:

- useSyncExternalStore
- useImperativeHandle
- Ref Forwarding
- Lazy Component Loading
- Dynamic Component Composition
- React Portals
- Server and Client Component Composition
- Dynamic Imports
- Suspense-Based Loading
- Error Boundary Strategies

## Category F: Performance and Rendering Patterns

Include:

- React.memo
- useMemo
- useCallback
- Code Splitting
- Lazy Loading
- List Virtualization
- State Management Optimization
- Rendering Optimization
- Component Isolation
- Avoiding Unnecessary Re-renders
- Stable References
- Efficient Context Usage

Explain the difference between performance APIs and architectural patterns. Do not present hooks such as useMemo or useCallback as standalone design patterns.

## Category G: Scalable Frontend Architecture

Include:

- Feature-Based Architecture
- Module Composition
- Dependency Injection
- Micro-Frontend Integration
- Scalable Frontend Architecture
- Shared Component Libraries
- Design System Architecture
- Application-Level Provider Architecture
- Domain-Oriented Component Organization

## Curriculum Requirements

For every topic:

- Define its category and classification.
- Define its difficulty level.
- Identify prerequisites.
- Explain its learning objectives.
- Provide accurate React and TypeScript examples.
- Include practical use cases.
- Include an appropriate visualization.
- Include exercises and assessment.
- Explain common mistakes.
- Include relevant references.

Difficulty levels:

- Beginner
- Intermediate
- Advanced
- Expert

Also support learning duration estimates and learning status.

Do not create low-quality lessons simply to fill the library.

Prioritize excellent learning experiences over the number of lessons.

Initially develop three representative, high-quality lessons:

1. Compound Components.
2. Render Props.
3. State Reducer Pattern.

Use these lessons to validate the content structure, visualization engine, playground, and assessment system before expanding the curriculum.

The content architecture must make it easy to add future lessons without rebuilding the UI.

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

Use meaningful visualizations for progress rather than relying entirely on numbers and cards.

Keep the dashboard focused and useful.

Avoid unnecessary dashboard widgets.

## 7.2 Pattern Library

Provide a searchable and filterable library.

Each pattern card should display:

- Pattern name.
- Short description.
- Category.
- Difficulty.
- Estimated learning duration.
- Learning status.
- Relevant visual identifier.

Support filters for:

- Category.
- Difficulty.
- Learning status.
- Topic type.
- Estimated duration.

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

Provide structured learning journeys.

Examples:

- React Design Patterns Foundations.
- Component Composition Mastery.
- Advanced React Patterns.
- React State Architecture.
- Scalable React Architecture.
- Performance and Rendering Optimization.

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
- Cards.
- Navigation.
- Progress indicators.
- Badges.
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

- Establish the Neon Laboratory visual direction.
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

After the core experience is validated, expand the curriculum systematically.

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

- The application follows the Neon Laboratory brand.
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

# 18. Your First Task

Begin with **Phase 0 — Product Discovery and Specification**.

Do not immediately start building the application.

First:

1. Inspect the existing project repository and environment.
2. Review this entire master prompt.
3. Identify any essential product or technical decisions that remain unresolved.
4. Research current official React, Next.js, and relevant library documentation where necessary.
5. Define the MVP boundaries.
6. Design the initial curriculum structure.
7. Define the lesson content model.
8. Propose the application architecture.
9. Identify major technical risks, particularly around interactive visualization and isolated code execution.
10. Prepare the Phase 0 documentation.

Produce the initial documents:

- `PRD.md`
- `CURRICULUM.md`
- `ARCHITECTURE.md`
- `IMPLEMENTATION_PLAN.md`
- `DECISIONS.md`

When Phase 0 is ready, present the results and ask for my approval.

Do not begin Phase 1 until I approve the specification.

---

# FINAL PRODUCT VISION

Build PatternLab as a premium, futuristic React learning laboratory where developers do not simply read about design patterns — they see how patterns work, experiment with their implementations, solve real engineering problems, and demonstrate that they have mastered the concepts.

The quality of the educational experience, technical accuracy, visual storytelling, and practical application must take priority over the quantity of features.

**PatternLab — See the Pattern. Master the Craft.**

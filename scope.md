# Project Scope — Courses Summary

> Single source of truth for this project's moving parts and dependencies. Update this file in
> the same change that alters any item below. Mark unconfirmed dependencies `UNVERIFIED`.

_Last updated: 2026-12-16 by Codex_

## 1. Overview

This repository contains a Next.js course-summary interface and its tool-neutral project memory.
The main page exposes course navigation for 2Z03, 2DA4, and 3BB4, plus an All Deliverables tab;
each course contains Syllabus, Tasks, Notes, and Formula Sheet. All Deliverables combines graded task rows from
the three courses and reuses their saved checklist states. The 2Z03 Syllabus contains a persisted
grade calculator and its Tasks view contains a fixed course schedule with saved completion states.
The 2DA4 Syllabus contains a
persisted weighted grade calculator and its Tasks view contains a fixed Fall 2026 assessment and
lecture schedule with saved completion states. The 3BB4 Syllabus has its own persisted calculator and Tasks view. Each
Notes view renders its course's public, read-only Google Docs publication.

## 2. Tech Stack

- Language/runtime: TypeScript 7.0.2 on Node.js
- Framework: Next.js 16.3.5 with the App Router and React 19.3.0
- Styling: CSS maintained in the repository
- Hosting/deploy target: GitHub Pages static export through GitHub Actions
- Testing/package management: Vitest 5.0.0, Testing Library, and npm with `package-lock.json`

## 3. Code Modules

| Module/path | Responsibility | Reads | Writes |
|---|---|---|---|
| src/lib/formula-sheet.ts | Define and validate versioned formula blocks and seed content | Saved sheet JSON | Heading/formula/note blocks |
| src/components/formula-sheet.tsx | Edit, reorder, nest, delete/undo, render, and save the 2Z03 sheet | Formula blocks, KaTeX, browser storage | Sheet UI and versioned saved content |
| `src/lib/navigation.ts` | Course/section values, validation, labels, and URLs | Search parameters | Resolved selection and link URLs |
| `src/app/page.tsx` | Render the static route shell | Course shell | Rendered page |
| `src/components/course-shell.tsx` | Resolve client-side URL selection and compose the page | Search parameters and navigation contract | Active header and course content |
| `src/components/course-header.tsx` | Compose identity and both navigation levels | Resolved selection and navigation contract | Tab-link props |
| `src/components/tab-navigation.tsx` | Render accessible navigation links | Tab-link props | Semantic navigation markup |
| `src/components/empty-section.tsx` | Stable blank content landmark | None | Empty `main` landmark |
| `src/app/globals.css` | Desktop/mobile visual hierarchy | Component class names and active attributes | Presentation |
| `src/**/*.test.ts(x)` | Verify navigation and header behavior | Public module/component behavior | Test evidence |
| `next.config.ts` | Configure workspace discovery and static export | Current working directory and deployment base path | Turbopack root and exported site configuration |
| `vitest.config.ts` | Configure project test discovery | Vitest defaults and repository layout | Root-only test suite, excluding nested worktrees |
| `src/lib/grade-calculator.ts` | Validate persisted state and calculate current/Scheme I/Scheme II marks | Versioned grade state | Pure calculation result |
| `src/components/grade-calculator.tsx` | Render inputs/results and synchronize browser storage | User input and `localStorage` | Versioned saved grade state |
| `src/components/course-content.tsx` | Select calculator or blank content | Course and section selection | Page content |
| `src/lib/course-notes.ts` | Define the public per-course Google Docs viewer catalog | None | Typed Notes viewer data |
| `src/components/notes-viewer.tsx` | Render a responsive read-only Google Docs iframe | Course key and notes catalog | Notes view |
| `src/lib/course-tasks.ts` | Define the fixed 51-row 2Z03 task schedule and completion-state contract | None | Typed task rows and storage key |
| `src/lib/task-timeline.ts` | Select the latest task dated today or earlier | Typed task rows and local calendar day | Divider task ID or no divider |
| `src/lib/task-date.ts` | Format stored task times for human-readable display | Stored task date text | 12-hour Date-column text |
| `src/hooks/use-persistent-task-completions.ts` | Restore, save, and toggle task completion state | Task IDs and browser storage | Completion map |
| `src/components/tasks-table.tsx` | Render the 2Z03 chronological task table and toggle completion | Task rows and completion map | Saved completion state and table UI |
| `src/lib/3bb4-grade-calculator.ts` | Validate versioned 3BB4 marks and calculate current grade with MSAF final-weight transfer | 3BB4 grade state | Pure current grade |
| `src/hooks/use-persistent-3bb4-grade-state.ts` | Restore and save 3BB4 grade state in browser storage | 3BB4 grade state and browser storage | Versioned 3BB4 grade state |
| `src/components/3bb4-grade-calculator.tsx` | Render 3BB4 mark inputs, MSAF controls, and current grade | 3BB4 grade state | Saved grade state and calculator UI |
| `src/lib/2da4-grade-calculator.ts` | Validate versioned 2DA4 marks and calculate the straightforward weighted current grade | 2DA4 grade state | Pure current grade |
| `src/hooks/use-persistent-2da4-grade-state.ts` | Restore and save 2DA4 grade state in browser storage | 2DA4 grade state and browser storage | Versioned 2DA4 grade state |
| `src/components/2da4-grade-calculator.tsx` | Render 2DA4 assignment, lab, midterm, and final inputs and current grade | 2DA4 grade state | Saved grade state and calculator UI |
| `src/lib/3bb4-tasks.ts` | Define fixed 3BB4 assessment, lecture, and Tuesday tutorial task data and completion storage key | None | Typed 3BB4 task rows and storage key |
| `src/components/3bb4-tasks-table.tsx` | Render 3BB4 task table and saved checklist state | 3BB4 task rows and completion map | Checklist table UI |
| `src/lib/2da4-tasks.ts` | Define fixed Fall 2026 2DA4 assessment and lecture task data, including independently checkable Part 1 and Part 2 rows for each two-week lab, and completion storage key | None | Typed 2DA4 task rows and storage key |
| `src/components/2da4-tasks-table.tsx` | Render 2DA4 task table and saved checklist state | 2DA4 task rows and completion map | Checklist table UI |
| `src/lib/all-deliverables.ts` | Select and date-sort graded task rows from the three course catalogs | Course task data and grade category policy | Combined task rows with course identity |
| `src/components/all-deliverables-table.tsx` | Render the combined checklist and use each course's existing completion key | Combined rows and three completion maps | Combined table UI and saved course completion state |
| `/school-deadlines.json` | Publish dated assignments, tutorials, and labs for Alfred | Shared course task catalogs and Toronto dates | Static list of task types and UTC deadlines |
| `.github/workflows/deploy-pages.yml` | Test, export, and deploy static site | Git commit and package scripts | GitHub Pages artifact/deployment |

## 4. Databases

None. Browser `localStorage` is client-side persistence, not a project database.

## 5. Spreadsheets

None.

## 6. External Services, Web Apps, and Accounts

GitHub hosts the public `DenzelJohnson/courses-summary` repository and Pages site at
`https://denzeljohnson.github.io/courses-summary/`. Browser `localStorage` stores only grade inputs
on the current device under `courses-summary:2z03:grades:v1` and task completion state under a
separate versioned 2Z03 key. 3BB4 uses `courses-summary:3bb4:grades:v1` and
`courses-summary:3bb4:tasks:v1`, so no course reads or overwrites the other's data.

Google Docs hosts a read-only published source for each course's Notes view. The public source
content is owned and refreshed by Google Docs; this site only embeds the published viewer URLs and
does not send credentials or edit requests to Google. Browser `localStorage` stores 2DA4 marks under
`courses-summary:2da4:grades:v1` and task completion state under `courses-summary:2da4:tasks:v1`.

## 7. Automations

The GitHub Actions Pages workflow runs on pushes to `master` and manual dispatch. No
other project automation or scheduled task is known.

## 8. Dependency Map

- Formula Sheet selection -> navigation.ts exposes formula-sheet as the fourth section.
  CourseHeader generates links; CourseContent renders the 2Z03 editor and blank sections for
  2DA4 and 3BB4. Existing URLs remain compatible.
- Formula sheet storage -> the 2Z03 editor writes { version: 1, blocks } to
  courses-summary:2z03:formula-sheet:v1. Each block has a stable ID, kind
  (heading/formula/note), nesting level 1–3, and text. Formula blocks may also store an optional
  title, rendered as a caption above the equation. The validator restores existing blocks
  without titles and intentionally empty sheets. Existing grade and task keys are independent.
  No server, external account, or known automation reads or writes this key.
- Formula sheet insertion -> a single add toolbar uses the current block order and a
  selected position (start, end, or after a block ID). The position is editor state.
- Math rendering -> KaTeX (npm dependency) renders formula text with HTML plus accessible
  MathML. Its bundled stylesheet/fonts are imported by the root layout. Untrusted commands
  are disabled; errors render as source text. The seed uses integral limits above/below
  the sign and a superscript exponent. All assets are included in the static export.

- Course/section navigation contract -> produced by `src/lib/navigation.ts`; consumed by
  `src/app/page.tsx`, `src/components/course-shell.tsx`, `src/components/course-header.tsx`,
  `src/components/course-content.tsx`, both tab rows, and automated tests. The all-deliverables
  selection hides the course section row and has a bookmarkable URL.
- Search parameter selection -> produced by the browser URL; consumed by `resolveSelection`; the
  resolved values produce active states and all navigation URLs.
- Course-notes catalog -> produced by `src/lib/course-notes.ts`; consumed by `NotesViewer` and
  selected by `CourseContent` when the resolved section is `notes`. Google Docs publishes the
  embedded content independently; no project automation reads or writes the catalog.
- Component class/attribute names -> produced by React components; consumed by `globals.css`.
- Turbopack workspace root -> produced by `next.config.ts`; consumed by `next dev` and `next build` so unrelated parent lockfiles are ignored.
- Project operating memory -> governed by `AGENTS.md` and indexed by `docs/ai/INDEX.md`.
- No automation or external service reads or writes these contracts.
- Grade-state contract -> produced by calculator inputs and `localStorage`; consumed by the pure
  grade engine and result display. No server receives the marks.
- Task-schedule contract -> produced by `src/lib/course-tasks.ts`; consumed by the 2Z03 Tasks
  table, All Deliverables, the task-timeline helper, and their tests. Its optional calendar-day
  field establishes Fall 2026 task timing and has no external producer. Midterm 1 is scheduled
  for November 2, 2026 at 5:30 PM; its sort order also determines its calendar-day anchor.
- Task-completion contract -> produced by a Tasks-table toggle and browser `localStorage`; consumed
  by `use-persistent-task-completions`, each course Tasks table, and All Deliverables after
  navigation or reload. The combined view uses the same course keys and full task-ID lists so
  completion stays compatible, including lecture states. No server, automation, or grade-calculator
  module receives it.
- 3BB4 grade-state contract -> produced by 3BB4 calculator inputs and MSAF toggles; consumed by
  `3bb4-grade-calculator.ts`, its persistence hook, and result display. It uses a distinct storage
  key and has no producer or consumer outside the browser.
- 3BB4 task contract -> produced by `3bb4-tasks.ts`; consumed by the 3BB4 Tasks table,
  All Deliverables, and the keyed shared completion hook. Its optional calendar-day field is
  consumed by the timeline helper. Its unweighted tutorials and lectures are excluded from All
  Deliverables. Assignment 1 is due October 6, 2026, with no specified time; its shared
  display date and calendar-day anchor also place it in All Deliverables on that date.
  Assignment 2 is due November 2, 2026 at 11:59 PM, with matching display date and
  calendar-day anchor used by All Deliverables and the timeline helper.
  Assignment 3 is due December 9, 2026 at 11:59 PM via Avenue, with calendar anchor
  `20261209` used by All Deliverables and the timeline helper.
- Task-date display contract -> produced by `task-date.ts`; consumed by every Tasks table to render
  stored 24-hour times in 12-hour local-time notation. It does not alter task ordering, calendar
  anchors, or browser-persisted completion state.
- 2DA4 grade-state contract -> produced by 2DA4 calculator inputs and `localStorage`; consumed by
  `2da4-grade-calculator.ts`, its persistence hook, and result display. It uses a distinct storage
  key and has no producer or consumer outside the browser.
- 2DA4 task contract -> produced by `2da4-tasks.ts`; consumed by the 2DA4 Tasks table,
  All Deliverables, and the keyed shared completion hook. Its optional calendar-day field is
  consumed by the timeline helper and it must not affect the 2Z03 or 3BB4 task schedules. Each
  graded lab produces separate Part 1
  and Part 2 checklist rows with their own date and timeline anchor. Part 1 retains the historical
  `lab-N` ID so existing completion state remains valid; Part 2 uses a new `lab-N-part-2` ID.
- Task-timeline contract -> produced by the course task modules and the browser's local date;
  consumed by the course Tasks tables and All Deliverables to add a non-persistent divider class.
  GitHub Pages and task completion storage do not read or write this derived UI state.
- All Deliverables contract -> produced by the three existing course task catalogs; consumed by
  `all-deliverables.ts`, its table, and tests. Assessment types are included only where the course
  grading schemes assign weight. Known dates sort chronologically using Fall 2026 calendar dates;
  undated rows follow. Composite course/task IDs are used only for combined-view row identity.
- Fall 2026 finals -> the course catalogs provide 3BB4 on December 11 at 4:00 PM,
  2DA4 on December 14 at 7:30 PM, and 2Z03 on December 21 at 12:30 PM.
  The course Tasks tables, All Deliverables, and the timeline helper use their calendar dates.
  2DA4 adds a checkable final row; existing exam IDs and completion keys stay compatible.
- Shared completion-hook signature -> produced by `use-persistent-task-completions.ts`; consumed
  by the 2Z03, 2DA4, and 3BB4 Tasks tables, All Deliverables, and its tests. Each caller supplies
  its task IDs and a course-specific storage key, so their saved completion maps remain isolated.
- Static base path -> produced by the GitHub Actions environment and Next.js configuration;
  consumed by exported assets and internal navigation links.
- `out/` export -> produced by `npm run build`; consumed by the GitHub Pages upload/deploy actions.
- Vitest exclusion contract -> produced by `vitest.config.ts`; consumed by root test discovery so
  nested `.worktrees/` do not load a second dependency tree.

## 9. Known Fragilities / UNVERIFIED

- GitHub Pages requires this repository to be public on the current account plan; a private-repository
  Pages enablement attempt returned HTTP 422 on 2026-09-11.
- No historical code or external project memory was present to reconcile as of 2026-09-11.

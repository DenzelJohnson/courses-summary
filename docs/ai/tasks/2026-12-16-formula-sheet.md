# Task: Editable Formula Sheet tabs

- Status: COMPLETE
- Date: 2026-12-16
- Worktree: repository root

## Requirements and design

Add a fourth Formula Sheet section to each course. Keep 2DA4 and 3BB4 blank.
2Z03 starts with the Laplace Transforms subtitle and the user's formula, preserving
the supplied L[f(s)] notation. Its exponential is superscripted and integral limits
are stacked above and below the integral sign.

Use a clean reading view plus Edit sheet mode. The ordered block model supports
headings (three nesting levels), LaTeX formulas with live previews, and plain notes.
Insert before the first block or after any block; move, edit, delete, and undo deletion.
Nesting levels apply to individual blocks, so any item can be placed independently.
Persist each edit to a separate versioned browser key, matching existing device-local
saving behavior. Handle malformed JSON and storage failures; never replace saved empty
sheets with seed content. KaTeX ships its own local fonts with the static export.

## Scope and changed files

- Navigation catalog and routing in CourseContent.
- FormulaSheet component, its block model/validator, and focused tests.
- Global sheet CSS and root KaTeX CSS import.
- package.json/package-lock.json (KaTeX 0.19.1).
- scope.md and current-state.md.
- Preserved unrelated coursework, scope, INDEX, and error.log changes.

## Verification

- Test-first run failed for the missing fourth section and missing editor/model.
- Focused suite: 16 tests across four files passing.
- Full suite: 27 files, 85 tests passing.
- Static production build with GitHub Pages base path: passed.
- Browser: seeded integral limits/exponent visually checked; nested heading survives
  reload; other course tabs blank; no console errors; page and viewport both 390 px.
- Local listener: verified free loopback port 3017 before startup. The Next.js process
  belongs to this checkout (PID 81263 at verification). Preview left running for review.

## External state and handoff

Published commit `dd2aa91` to `origin/master` on top of the upstream Alfred deadline feed.
All 87 tests and the static production build passed on the combined revision.
[GitHub Pages workflow 49952179284](https://github.com/DenzelJohnson/courses-summary/actions/runs/49952179284)
completed successfully. The live 2Z03 tab renders the Laplace formula with stacked integral
limits and a superscript and opens the editor. The live 2DA4 and 3BB4 tabs are blank.
No remaining work.

## Equation title follow-up

Added an optional, editable title to each equation. It renders as a small underlined
caption directly above the math, saves with its equation, and can be cleared in the
editor. Existing version 1 sheets load with untitled equations. The new test failed
before implementation, then the focused tests, all 88 tests, and the static build
passed. The local browser confirmed the 14 px underline caption sits above the
equation and survives a reload.

## Editor toolbar follow-up

Replaced repeated add controls with one toolbar and an Insert at picker. The picker
defaults to the end and also supports the start and the position after any block.
The regression tests reproduced the four duplicate rows and now verify one of each
button and insertion at the start, between blocks, and into an empty sheet. The full
suite (89 tests) and static build passed. The local browser verified one toolbar and
its four position options for the two starter blocks.

## Follow-up release

The user authorized automatic publication of verified website updates going forward.
Recorded the project preference in AGENTS.md. All 89 tests and the production export
passed before pushing commit `a9d5a34` to master. GitHub Pages
[workflow 49955037822](https://github.com/DenzelJohnson/courses-summary/actions/runs/49955037822)
deployed it successfully. The live editor displayed one set of add buttons, four
insertion positions for the starter sheet, and the equation title field. No remaining work.

## Caption removal

Removed the introductory tagline and routine save confirmation shown in the user screenshot.
Edits still save automatically. Storage warnings still appear when needed. Equation titles
are part of the sheet content. The focused regression failed before the removal. All
90 tests and the production build passed afterward. Commit `7d18946` was pushed to
master and deployed by [GitHub Pages workflow 49963305216](https://github.com/DenzelJohnson/courses-summary/actions/runs/49963305216).
The live Formula Sheet was verified without either caption.

Information only in chat: none

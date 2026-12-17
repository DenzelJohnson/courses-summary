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

Information only in chat: none

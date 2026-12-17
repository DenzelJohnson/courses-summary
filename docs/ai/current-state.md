# Current State

_Verified: 2026-10-01 (All Deliverables published and checked live)_

Published update verified 2026-12-16: the Formula Sheet omits the introductory
tagline and routine save confirmation. Autosave and storage warnings remain available.
All 90 tests and the production build passed. The two captions were absent on the live
site after [GitHub Pages workflow 49963305216](https://github.com/DenzelJohnson/courses-summary/actions/runs/49963305216)
deployed commit `7d18946`.

Published update verified 2026-12-16: the 2Z03 editor supports an optional title on each
equation. The underlined caption appears directly above the equation at a smaller size
than the nested headings. Titles save with the equation using the existing browser key.
The editor has one add toolbar with a position picker for the start, end, or after any
block. All 89 tests and the static production build passed. The caption's style and
persistence were checked locally. The toolbar and title field were verified live after
[GitHub Pages workflow 49955037822](https://github.com/DenzelJohnson/courses-summary/actions/runs/49955037822)
deployed commit `a9d5a34`.

Published update verified 2026-12-16: all courses have a fourth Formula Sheet subtab.
2Z03 has a saved editor with three levels of headings, formulas with live math previews,
notes, insertion at any position, reordering, deletion, and undo. It starts with
Laplace Transforms and the requested integral; 2DA4 and 3BB4 remain blank.
The full suite has 87 passing tests and the production export passes. Nested heading
restoration and 390 px containment were checked locally. The 2Z03 editor and math formatting
and the two blank tabs were checked live.
[GitHub Pages workflow 49952179284](https://github.com/DenzelJohnson/courses-summary/actions/runs/49952179284)
deployed commit `dd2aa91`.

Published update verified 2026-11-12: All Deliverables shows the three finals in
chronological order: 3BB4 December 11 at 4:00 PM, 2DA4 December 14 at 7:30 PM,
and 2Z03 December 21 at 12:30 PM. Workflow
[43265937730](https://github.com/DenzelJohnson/courses-summary/actions/runs/43265937730)
deployed commit `1bfb592` successfully. All 77 tests and the static build passed;
see [task evidence](tasks/2026-11-12-final-exam-schedule.md).

Published update verified 2026-11-03: 3BB4 Assignment 3 is due Wednesday, December 9,
2026 at 11:59 PM via Avenue. Both 3BB4 Tasks and All Deliverables were checked live.
All 77 tests and the static production build pass. Workflow
[41708903181](https://github.com/DenzelJohnson/courses-summary/actions/runs/41708903181)
deployed commit `9223c8b` successfully;
see [task evidence](tasks/2026-11-03-3bb4-assignment-3-due-date.md).

Published update verified 2026-10-29: 3BB4 Assignment 2 is due November 2, 2026 at
11:59 PM; 2Z03 Midterm 1 is scheduled for Monday, November 2, 2026 at
5:30 PM, following the user's correction. Shared data updates both course Tasks views and All Deliverables, including
chronological ordering and timeline anchors. All 77 tests and the static production build
pass. Workflow [40915910514](https://github.com/DenzelJohnson/courses-summary/actions/runs/40915910514)
deployed commit `871359e` successfully, and both course task tables and All Deliverables
were verified live;
see [task evidence](tasks/2026-10-29-assignment-and-midterm-dates.md).

Published update verified 2026-10-05: 3BB4 Assignment 1 is due October 6, 2026, with
calendar anchor `20261006`. Both 3BB4 Tasks and All Deliverables consume this date.
The 77-test suite and GitHub Pages static build pass. Workflow
[37406465977](https://github.com/DenzelJohnson/courses-summary/actions/runs/37406465977)
deployed commit `52975c6` successfully, and both views were checked live;
see [task evidence](tasks/2026-10-05-3bb4-assignment-1-due-date.md).

The Courses summary, 2Z03 calculator, and 2Z03 Tasks table are merged into `master`, published,
and verified live.

## Required Outcome

- Identity label: **Courses**, with no subtitle.
- Primary tabs: 2Z03, 2DA4, 3BB4, and All Deliverables.
- Secondary tabs for every course: Syllabus, Tasks, Notes, Formula Sheet.
- Default selection: 2Z03 and Syllabus.
- 2Z03 Syllabus: saved grade calculator with Scheme I/II comparison.
- 2Z03 Tasks: 51-row chronological schedule with a saved completion checklist.
- 2DA4 Syllabus: saved weighted grade calculator with five assignments at 2% each, five labs at
  2% each, a 30% Midterm 1, and a 50% Final Exam.
- 2DA4 Tasks: saved 53-row chronological schedule covering 37 Monday/Wednesday/Friday lectures,
  ten separate lab-part rows, Assignments 1–4, Midterm 1, and the final exam. Lectures skip the
  October 12–18 Fall Break and end on Wednesday, December 9. Each attended lab week has its own `Lab N - Part 1` or
  `Lab N - Part 2` checklist row and its own timeline anchor. Historical `lab-N` completion state
  remains attached to Part 1; each new Part 2 starts incomplete.
- 3BB4 Syllabus: saved grade calculator with three 10% assignments, a 20% midterm, a 50% final,
  and assignment/midterm MSAF controls that transfer weight to a saved final mark.
- 3BB4 Tasks: saved 35-row checklist with three assignments, a midterm, final exam, Lectures 1–18,
  and Tutorials 1–12 on Tuesdays from September 15 through December 8, excluding Fall Break.
  Unknown dates are `TBD`.
- All Deliverables: one chronological table of the 35 graded tasks across all three
  courses, with Course, Type, Name, Date, and Checklist columns. It includes both parts of the
  2DA4 graded labs, excludes lectures and unweighted 3BB4 tutorials, and shares each course's
  existing saved checklist state. Undated tasks follow dated tasks.
- 2Z03, 2DA4, and 3BB4 Tasks: a bright purple divider follows the final table-ordered dated task on or
  before the browser's local calendar day; `TBD` tasks do not participate. Assignment, Lab,
  Midterm, and Exam rows have pale-purple emphasis; Lecture rows remain unhighlighted.
- Every Tasks Date column renders stored times in 12-hour AM/PM notation; this display-only
  formatting does not alter task order, calendar anchors, or saved checklist state.
- Every Notes tab shows its matching public, read-only Google Docs publication in a responsive
  embedded viewer. Google Docs refreshes the published source independently.
- Presentation: screenshot-inspired two-row header with burgundy active pills; no copied branding.

## Deployment

Public repository: [DenzelJohnson/courses-summary](https://github.com/DenzelJohnson/courses-summary)

Live site: [denzeljohnson.github.io/courses-summary](https://denzeljohnson.github.io/courses-summary/)

## Verification So Far

- Vitest: 7 files, 26 tests passing from the repository root; nested worktrees are excluded from discovery.
- Next.js 16.3.5 static production export succeeds with the GitHub Pages base path.
- Browser: calculation, saved-value refresh, both schemes, missed-midterm state, blank-view isolation, zero console errors, and 390 px layout verified; document width equals viewport width.
- GitHub Actions Pages workflow run `34659436007`: build and deployment succeeded on 2026-09-11.
- Tasks feature evidence: 34 tests pass; static export passes; browser confirms four table columns,
  51 data rows, refresh persistence, blank 2DA4 Tasks, no console errors, and 390 px containment.
- GitHub Actions Pages workflow run `34663726911`: build and deployment succeeded on 2026-09-11.
- 3BB4 feature evidence: 15 Vitest files and 43 tests pass; static export passes; browser confirms
  calculator persistence, MSAF input disabling, 23 Tasks rows, saved checklist status, and 2Z03
  regression coverage. GitHub Actions Pages workflow
  [34772391175](https://github.com/DenzelJohnson/courses-summary/actions/runs/34772391175) succeeded
  on 2026-09-13 and the live 3BB4 Syllabus and Tasks views were checked.
- Timeline-emphasis feature evidence: 16 Vitest files and 48 tests pass; static export passes;
  local and live browser checks confirm the 2Z03 current-task divider and both tables' assessment
  emphasis. GitHub Actions Pages workflow
  [34773465419](https://github.com/DenzelJohnson/courses-summary/actions/runs/34773465419) succeeded
  on 2026-09-13.
- Notes-embed feature evidence: 17 Vitest files and 50 tests pass; static export passes;
  independent review found no issues; local and live browser checks confirm the 2Z03, 2DA4, and
  3BB4 published Docs frames. GitHub Actions Pages workflow
  [34774933276](https://github.com/DenzelJohnson/courses-summary/actions/runs/34774933276) succeeded
  on 2026-09-13.
- 2DA4 calculator/tasks feature evidence: 22 Vitest files and 60 tests pass; static production build
  succeeds. The calculator persists 12 validated marks with 10% assignments, 10% labs, 30% Midterm
  1, and 50% Final Exam. The Tasks view persists all 10 supplied assessment rows.
- The 2DA4 feature is published from `master` using the `DenzelJohnson` GitHub account; the prior
  `denzel-johnson_gale` HTTP 403 is resolved.
- 2DA4 lecture-schedule feature evidence: 22 Vitest files and 61 tests pass; static production build
  succeeds. The 37 lectures are dated from Sep 9 through Dec 9, 2026, with no rows in the Oct 12–18 break.
  GitHub Pages workflow [34808468985](https://github.com/DenzelJohnson/courses-summary/actions/runs/34808468985)
  built and deployed successfully on 2026-09-14.
- 3BB4 tutorials/task-time display feature evidence: 23 Vitest files and 67 tests pass; static
  production build succeeds. GitHub Pages workflow
  [34809537593](https://github.com/DenzelJohnson/courses-summary/actions/runs/34809537593) built
  and deployed successfully on 2026-09-14.
- 2DA4 two-week lab correction evidence: focused data and component tests pass; the full suite has
  23 files and 67 tests passing; static production build succeeds; independent review found no
  functional issues. GitHub Pages workflow
  [36362430178](https://github.com/DenzelJohnson/courses-summary/actions/runs/36362430178) built and
  deployed successfully on 2026-09-27, and the live Tasks table was checked for all five lab rows.
- 2DA4 separate-lab-parts evidence: focused task-data and table tests pass; the full suite has 23
  files and 68 tests passing; the Next.js static production build succeeds; independent review
  found no issues. GitHub Pages workflow
  [36443660794](https://github.com/DenzelJohnson/courses-summary/actions/runs/36443660794) built and
  deployed successfully on 2026-09-28, and the live 2DA4 Tasks view confirms all ten separately
  checkable lab-part rows and their scheduled dates.
- All Deliverables evidence: navigation, aggregation, and component tests pass; the merged `master`
  suite has 25 files and 77 tests passing, including same-day ordering. Next.js static production
  build succeeds. Independent review found no blocking issues. GitHub Pages workflow
  [36881457755](https://github.com/DenzelJohnson/courses-summary/actions/runs/36881457755)
  deployed merge commit `057c0bc` successfully on 2026-10-01. The live browser shows 34 graded rows,
  both separately checkable parts of each 2DA4 lab, no lectures or unweighted tutorials, `TBD`
  rows at the end, and the existing saved checklist statuses. The 1280 px page has no horizontal
  overflow.

# FS-08B — Audit corrections and regression verification

The [independent audit](INDEPENDENT_AUDIT.md) remains the historical baseline. A02–A05 passed their targeted checks. A01 now supports cooperative validation and cancellation. Browser delays remain material. Hold deployment for human review.

## Findings and evidence

| ID | Before and cause | Correction and verification |
|---|---|---|
| A01 · P1 | A synchronous handler processed every line before publishing results. Audit 100,000-row check took 1,561 ms. Fresh baseline took 1,160 ms without progress. | [Batch](../src/domain/batch.ts) shares a generator between synchronous and [asynchronous](../src/checkBatch.ts) callers. [App](../src/App.tsx) guards publication by controller identity. Cancellation and retry worked. See timing limitations below. |
| A02 · P1 | AAA-１２３４ incorrectly blamed the hyphen. AéA-1234 blamed prefix, separator and serial. The first non-ASCII run was treated as the separator. | [Validation](../src/domain/validate.ts) anchors on a hyphen run when available. Exact regression lists now contain only invalid_serial and invalid_prefix respectively. A😀A-1234 gives only invalid_prefix. A NUL after the hyphen gives length and serial errors. |
| A03 · P2 | 2027-01-01 and 123-45678901234567890 were classified as LLPIN. AAA-ABCD was unsupported. Numeric prefixes and unbounded suffixes qualified, while a digit was required. | [Classifier](../src/domain/input.ts) requires a letter and bounds the loose hint to 12 code points. The two numeric cases now give unsupported_identifier. AAA-ABCD gives invalid_serial. Canonical acceptance remains ASCII-only. |
| A04 · P2 | UTF-16 slicing counted a replacement emoji twice. L17110MH1973PLC01978😀 gave length 22. Appending an emoji gave 23. | Code-point slicing now isolates invalid_registration for the replacement and reports 22 for the addition. Tests cover all six fields. |
| A05 · P2 | Placeholder #738397 on #fbfcfe measured 3.77:1. | [CSS](../src/style.css) uses existing muted text. Chrome computed RGB 80,99,122. Relative luminance ratio 6.00:1, above 4.5:1. |

## Regression verification

Before source changes, npm.cmd test -- diagnostics.test.ts failed 16 of 23 cases. All 23 now pass, including separator, prefix, serial, normalization severity and classifier boundaries. Five [batch tests](../src/checkBatch.test.ts) cover deep equality at 256 and 100,000 rows, mixed breaks, skipped lines, duplicates, summary reconciliation, progress, cancellation and the India year boundary.

The first clock spy broke the formatter constructor. A second attempt using fake Date alone exposed that implicit Intl formatting used the system clock. Passing an explicit new Date() allowed the test to cross midnight in India during a yield and verify the original year was retained.

Windows Node 24.12.0. Final npm.cmd run typecheck, npm.cmd run lint, npm.cmd test and npm.cmd run build all exited 0. Vitest 4.1.12 passed 126 tests in six files, including all 98 original tests. Vite 8.4.6 bundled 2,266 modules. The lockfile was preserved. An isolated copy of src, index and build inputs failed offline npm.cmd ci with ENOTCACHED for zod-validation-error 4.0.2. A fresh cache and network retry installed 199 packages from the lockfile and built successfully. The copied subset omitted documentation, so asset hashes differed.

## Browser measurements

Windows Intel i5-1235U, headless Chrome 159, local production preview. Repeated the audit fixture of a valid CIN, valid LLPIN, unresolved CIN and bad text. Timings in ms through the second animation frame. Insertion used the native textarea value setter and input event. The focused runs also selected the textarea. Export measured click through frames, with row count read from the generated blob. Single runs are sensitive to load.

| Run | Insert | First observed processing | Completion | Export / rows | Long tasks over 50 ms |
|---|---:|---:|---:|---:|---|
| Before 100,000 | 2333 | None | 1160 | 545 / 100000 | 167, 2140, 549, 456, 139, 188, 208, 240, 506 |
| After 1,000 | 34 | Completed by observation | 117 | 32 / 1000 | 65 |
| After 10,000 | 253 | Completed by observation | 209 | 122 / 10000 | 235, 92, 97, 78, 108 |
| After 100,000 | 2446 | 530 at 64 | 2734 | 1688 / 100000 | 137, 2270, 278, 1019, 52, 580, 429, 516, 1642 |
| After 100,000 without focus or selection | 986 | 270 at 1472 | 694 | 788 / 100000 | 53, 931, 56, 404, 92, 60, 778, 69 |

The focused 100,000-row run preceded the explicit clock argument correction. The other corrected runs used the final build. Long tasks span insertion through export and cannot all be attributed to validation. The browser showed one intermediate count per large mixed run. Unit tests verify monotonic progress and completion. The scheduler checks elapsed time every 64 rows, targets 10 ms slices and limits intermediate reporting to roughly every 80 ms. It uses scheduler.yield with a timer fallback. Initial splitting, individual expensive rows, rendering and export can still block. [Long-task guidance](https://web.dev/articles/optimize-long-tasks)

All mixed runs reconciled 50% valid, 25% review and 25% invalid. Valid page two began at line 50 with 25 mounted rows. Full exports retained 019786. At 320 and 1280 px the sample returned 6 total, 4 valid, 1 review and 1 invalid. Scroll widths matched client widths of 305 and 1265.

During a repeated LLPIN run, cancellation at 576 of 100000 hid results and export and preserved 900000 input characters. The second frame took 901 ms. A second trial at 832 took 730 ms. Immediate retry completed with 100000 valid rows. Loading the sample and clearing left no old results. Editing, clearing and sample loading abort the active run. A repeated submit is guarded by the active controller.

## Remaining limits and verdict

A01 has functional cancellation but inconsistent responsiveness. The focused run was slower than baseline and the observed cancellation delays warrant review. Profile rendering and input costs separately before considering a worker. Native clipboard, spreadsheet interpretation, screen readers and physical phones remain unverified. Public access and submission deliverables await separate approval. [Unicode counting reference](https://developer.mozilla.org/en-US/docs/Glossary/UTF-16)

## FS-08C — Final performance investigation

**Ready with documented limitation**, subject to human approval. Ordinary checks and data integrity passed. At 100,000 rows, input, progress, cancellation and export can visibly pause. The investigation did not isolate a single dominant cause.

### Evidence and change

Chrome 159 headless on the same Windows i5-1235U production preview. Instrumented large String.split calls, browser long tasks and Chrome DevTools Performance metrics. In each of three focused baseline checks the domain split ran once (2 ms) and the App count split ran twice (2–5 ms each). The split timings exclude filtering and trimming. App recomputed the entire count on progress and completion renders. [App.tsx](../src/App.tsx) now memoizes the count by draft. All six corrected large checks showed only the domain split during checking. No changes to focus, scheduling, validation or export.

The textarea remains controlled. The measurements establish repeated parsing but do not establish repeated DOM value writes or a selection-specific cause. The domain prepares lines before yielding, then checks its time budget every 64 rows. Progress is already throttled. Results filter the batch on status changes and mount 25 rows by default. Export serializes all rows synchronously.

### Production preview

Milliseconds to the second animation frame, median (range) across three fresh page loads per large condition. Same four-line fixture as FS-08B. Native textarea setter and input event, with focus and select before insertion in focused runs. No clipboard measurement. Export timing ends at the second frame after clicking, excluding disk completion.

| 100,000 rows | Insert | Check to results | Export |
|---|---:|---:|---:|
| Before, focused | 778 (709–919) | 823 (781–864) | 395 (386–409) |
| After, focused | 743 (716–877) | 829 (565–868) | 423 (416–448) |
| After, unfocused | 711 (654–811) | 492 (485–668) | 417 (401–451) |

The focused ranges overlap. The change removes redundant work without demonstrating a wall-time improvement. The unfocused comparison suggests a contribution from focus or selection but does not separate them. Across the full focused workflow, median Chrome script time was 407 ms before and 431 ms after. Layout was 429 and 418 ms, respectively. These are cumulative metrics across insertion, checks, filtering, paging and export. Long tasks persisted, including an 808 ms task in a corrected focused run. [DevTools guidance](https://web.dev/articles/long-tasks-devtools) · [Long tasks](https://web.dev/articles/optimize-long-tasks)

Intermediate progress was sampled at 547–601 ms before, at 585 and 599 ms in two corrected focused trials, and at 444–575 ms in unfocused trials. One focused trial had completed by the first observation. Actual intermediate counts ranged from 1,472 to 6,272. Frame sampling does not establish first paint.

| Rows, single corrected runs | Insert | Check | Export | Valid / review / invalid |
|---|---:|---:|---:|---|
| 10 | 9 | 34 | 33 | 6 / 2 / 2 |
| 1,000 | 16 | 33 | 34 | 500 / 250 / 250 |
| 10,000 | 77 | 40 | 50 | 5000 / 2500 / 2500 |

All mixed runs exported exactly the input count with 019786 preserved. The 100,000-row totals were 50,000 valid, 25,000 review and 25,000 invalid. Valid page two began at line 50. A first cancellation probe reached completion before clicking. Retrying with an explicit Cancel check guard stopped at 3,776 of 100,000 repeated LLPINs. No results or export appeared, and the input matched exactly. Cancellation took 529 ms to the second frame. Immediate retry returned 100,000 valid rows. In a separate cancellation and sample replacement trial, the six sample results remained after 500 ms.

npm.cmd run typecheck, npm.cmd run lint, npm.cmd test and npm.cmd run build exited 0. All 126 tests passed across six files. Existing accessibility and security coverage was preserved. This phase did not repeat screen-reader, physical phone or spreadsheet checks. Extreme-batch latency remains the release limitation.

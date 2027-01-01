# FS-08A — Independent engineering and product acceptance audit

## Executive summary

Hold deployment pending review. **0 P0, 2 P1, 3 P2, 0 P3** application findings. The production build and all 98 tests passed. The checker correctly separates format, plausibility, recognition and registry verification in the cases reviewed. Large batches block interaction and some invalid LLPINs receive misleading repair instructions. The submission milestones remain open and are separate from the defect counts.

## Requirements traceability

| Requirement | Evidence | Result |
|---|---|---|
| Mixed CIN and LLPIN, verdict and reasons | Both assessment examples and mutations, browser sample and invalid-only run | Partial, A02–A04 |
| Company, listing, state, year, classification | Six CIN slices, LLP availability labels, warning and invalid rows | Pass within documented evidence |
| Format versus registry | Notice, table caption, contract and CSV | Pass |
| Blank lines, duplicates, ordering, counts | Batch tests, mixed probes, filtered page two and export | Pass |
| Long lists, progress, stale results | 100,000 rows retained, editing cleared results, synchronous processing | Partial, A01 |
| First use, mobile, keyboard | Empty alert, screenshots, five widths, keyboard focus, contrast | Partial, A05 |
| Local privacy and optional CSV | Production request log, source and serialized data | Pass for observed behavior |
| Public URL, public repository, complete unedited Markdown chats and screen/camera video | [Progress](PROGRESS.md), Git has no commits, no chat directory in workspace | Pending separate authorization and verification |

## Verification

Read AGENTS and all nine baseline documents in the brief. Reviewed source, tests, manifest, lockfile, ignore rules and built entry point. Windows, Intel Core i5-1235U, Node 24.12.0. Used temporary stdin probes with Vite SSR module loading and isolated headless Chrome 159 against local Vite production preview. Initial Chrome launches failed with GPU process errors in the workspace sandbox. An isolated retry outside that sandbox with GPU disabled succeeded. Temporary browser profiles were removed.

| Command | Actual outcome |
|---|---|
| npm.cmd run typecheck | Exit 0 |
| npm.cmd run lint | Exit 0 |
| npm.cmd test | Vitest 4.1.12, four files, 98 passed, 5.26 s |
| npm.cmd run build | Exit 0 including typecheck, Vite 8.4.6, 2,265 modules, 1.16 s bundling |
| npm.cmd ls --depth=0 | Exit 0, installed direct versions matched lock entries in a separate Node comparison |
| git status -sb | Unborn master, untracked project |

## Confirmed findings

For A02–A04, paste each example on its own line and select Check identifiers. Evidence comes from direct validation with reference year 2027. All examples returned invalid with null metadata.

### A01 · P1 · Large checks block the page

[App.tsx lines 41–64](../src/App.tsx#L41) and [batch.ts lines 10–19](../src/domain/batch.ts#L10). Repeat the four-line fixture below 25,000 times and check twice. Policy §6 and the specification require chunking and progress. The entire split and validation run in one event handler. The first check took 1,561 ms to the second frame. Long tasks included 877 and 511 ms during the run. Only a pre-check warning and completion announcement appeared. A user cannot interrupt a running check by editing.

Preserve the synchronous domain entry point and reuse its accumulator in a yielding UI loop. Capture the year once, report progress and invalidate old work on edit, clear or resubmit. Regression test a 100,000-row run with an intervening edit, responsive input, no late overwrite and exact final counts and duplicate flags. Measure again before considering a worker.

### A02 · P1 · LLPIN diagnostics blame correct fields

[validate.ts lines 39–50](../src/domain/validate.ts#L39). For `AAA-１２３４` expect only invalid_serial. Actual invalid_separator and invalid_serial. For `AéA-1234` expect only invalid_prefix. Actual invalid_prefix, invalid_separator and invalid_serial. For `AAA-\u00001234` with a literal NUL after the hyphen, actual invalid_length and invalid_separator even though the hyphen is correct. The first non-ASCII-alphanumeric run becomes the separator, swallowing adjacent malformed characters.

Anchor an identifiable ASCII hyphen and validate both sides independently. Handle repeated or replacement separators separately. Assert exact issue arrays for these cases, full-width digits and the existing double-hyphen and short-prefix fixtures.

### A03 · P2 · Family hints overreach and miss clear candidates

[input.ts lines 29–32](../src/domain/input.ts#L29). `2027-01-01` returned LLPIN with length, prefix, separator and serial errors. `123-45678901234567890` also returned LLPIN. Expect generic guidance for these ambiguous numeric strings. Conversely `AAA-ABCD` returned unsupported_identifier despite a precise letter prefix, hyphen and four-character suffix. Expect invalid_serial. The loose prefix rule accepts all digits and unlimited suffix length but requires some digit anywhere.

Require stronger family evidence for numeric prefixes and recognize an exact three-letter hyphenated candidate with four malformed serial characters. Test all three kinds and issue lists alongside A1A-1234, FLLPIN-1234 and arbitrary text. Avoid assigning a family to every malformed string.

### A04 · P2 · Character counts use UTF-16 units

[validate.ts lines 33–35 and 61](../src/domain/validate.ts#L33). Replace the final digit of the assessment CIN with 😀. `L17110MH1973PLC01978😀` has 21 code points. Actual message says 22 characters and omits registration guidance. Expect a registration error for the one-character substitution. Count code points for diagnostics and use consistent field boundaries on non-ASCII input. Test an astral substitution in each field and an appended emoji. Keep ASCII-only acceptance.

### A05 · P2 · Low contrast example text

[style.css lines 44–50](../src/style.css#L44). Open the empty form. Computed placeholder RGB 115,131,151 on 251,252,254 gives 3.77:1 using relative luminance. Expect 4.5:1 for normal-size examples. The permanent label and instructions remain readable. Use the existing muted color and check computed contrast at both mobile and desktop widths. [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Domain and test review

The independent layout check used positions 1, 2–6, 7–8, 9–12, 13–15 and 16–21. The ASCII checks, L/U meanings and FLC label agree with the historical 2015–16 ASI §3.3.3 table. FLC means public limited foreign company incorporated in India. NPL retains historical Section 25 terminology. The manual period establishes evidence scope. Current issuance dates and universal allocation rules remain uncertain. [Government ASI manual](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/asi_instruction_manual_2015-16.pdf#page=24)

Compared all 35 geographic entries and 12 classifications with [research](DOMAIN_RESEARCH.md). CT, UR, OR, TG and PY match the documented labels. JK, DN and DD warn about historical jurisdiction. LD is Lakshadweep. SK, LH, LA, OD, CG, UT, UK, TS, DH, PN and TZ remain unresolved. No supported common omission established from the supplied evidence. Preserve the weaker OD and Ladakh evidence and provisional labels. The MCA transfer example supports TG with an older incorporation year. No state formation cutoff is warranted. [MCA AP-to-TG list](https://www.mca.gov.in/Ministry/pdf/AP_to_TG.pdf#page=1)

The 2009 MCA list supports hyphenated LLPINs. Compact expansion is a local convenience. No state or year is decoded. Listing and company type are inapplicable. [MCA LLP list](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1)

A 23-entry probe yielded 4 valid, 1 review and 18 invalid. X replacing L produced a listing error. Removing or appending a digit gave length only. A full-width final digit and a NUL in the registration field failed. A heavily corrupted CIN-like string with no reliable anchor received generic guidance. Explicit FCRN and FLLPIN labels were unsupported. Outer tabs and lowercase compact LLPIN normalized to AAA-1234 with trim, uppercase, hyphen and duplicate notices. The suite also checks CRLF, CR, LF, blank physical lines, repeat equality and multiple field failures.

With year 2027 injected, ZZ plus XYZ produced both warnings and review. Changing year to 2028 yielded only future_year, structurally valid with null metadata. Year 0000 failed and 0001 passed by policy. JK plus NPL produced both historical warnings and remained valid. Registration 019786 retained its zero. Registry status remained not_performed.

The strongest tests assert complete CIN metadata, exact issue order and batch equality. The LLPIN table uses toContain, allowing A02. Its full-width fixture checks only the serial error. Add exact negative assertions, ambiguous family samples and the instant before the India year rollover. The suite has one runner smoke test and no mounted React workflow. The stress tests establish retention, leaving responsiveness and progress untested. The architecture document still describes a placeholder and planned features. The specification promises progress while UI decisions explicitly document synchronous operation.

## Browser and accessibility

The initial form showed zero entries and instructions. Empty submission showed an alert and focused the textarea. Loading and checking the sample displayed 6 total, 4 valid, 1 review and 1 invalid. The review filter showed line 4 with ZZ and retained all totals. CIN disclosure opened. The compact sample displayed its original and both notices. Editing removed the table. Checking bad and AAA-12X4 showed two invalid rows with five dashes each. Clear emptied the input and removed results. Forcing the browser date formatter to throw in an isolated page produced the retry message and retained AAA-1234.

At 320, 360, 390, 768 and 1280 CSS px the document widths were 305, 345, 375, 753 and 1265 px with a 15 px scrollbar. A 5,000-character line wrapped at 320 px with scroll width equal to client width. The saved [mobile](ui-390.png) and [desktop](ui-1280.png) views show consistent spacing, clear action hierarchy and a prominent format-only notice. Mobile cards retain the five fields. Status text and icons accompany color. Keyboard Tab reached sample, textarea and submit with a visible 3 px outline. Source includes associated labels, native buttons, table headers, caption, pressed filter state, live range and completion status. Screen reader behavior, full keyboard traversal, zoom and physical phones remain unverified. [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

### Performance

Repeated four-line fixture in order. L17110MH1973PLC019786, AAA-1234, L17110ZZ1973XYZ019786, bad. Times in ms rounded to nearest integer. Browser timings include interaction through two animation frames. Domain timings use Node validateBatch alone. Browser export measures click through frames, excluding disk completion.

| Rows | Domain twice | Insert | Check / repeat | Filter / next | Export |
|---|---|---|---|---|---|
| 1,000 | 8 / 5 | 1381 / 1175 | 35 / 33 and 22 / 34 | 33 / 34 and 32 / 34 | 32 / 33 |
| 10,000 | 41 / 34 | 88 | 81 / 32 | 34 / 33 | 50 |
| 100,000 | 171 / 213 | 1349 | 1561 / 244 | 254 / 271 | 512 |

The 1,000-row runs used execCommand insertText. The 10,000-row attempt with that method timed out. Larger successful runs used the native textarea setter and input event. Two multi-run probes hit a 55-second watchdog, including one after the first 10,000-row result. A fresh 100,000-row run succeeded. These are automation timings. Native clipboard performance and timeout cause remain unresolved. Long-task observer reported 1,374 and 1,167 ms on simulated insertion, 79 and 68 ms in the 10,000-row run and up to 1,254 ms at 100,000. The threshold is 50 ms. [web.dev long tasks](https://web.dev/articles/optimize-long-tasks)

Every completed run reconciled 50% valid, 25% review and 25% invalid. Valid page two began at physical line 50 with 25 mounted rows. Export included every input row. Pagination bounds DOM work. Full input, split strings, result objects, filtered array and CSV intermediates may coexist. Peak heap and leak behavior remain unmeasured.

## Security and CSV

Reviewed [OWASP CSV Injection](https://community.owasp.org/attacks/CSV_Injection) and [Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/). Original and normalized identifiers contain arbitrary input. Other user-derived codes are constrained to ASCII letters or digits, with fixed templates for messages and derived labels. All 18 columns pass through the same quoting function. Harmless probes confirmed apostrophe prefixes for =, +, -, @ and all four full-width equivalents in both identifier columns, including leading whitespace, NUL and zero-width format characters. A leading tab was protected. Embedded quotes doubled, commas and semicolons remained inside fields, and an injected field with CRLF stayed quoted. Normal batch splitting separates physical lines.

Browser export clicks produced full-batch blobs from filtered page two with 019786 intact. Source adds a UTF-8 BOM. The suite checks not_performed per row. URL revocation was observed after the timer. Disk download completion and Excel interpretation were unverified. Excel was installed but no spreadsheet session was run. Apostrophes alter raw field text and spreadsheet import or resaving may change protection or strip zeros. Import numeric-looking identifiers as text.

## Architecture and readiness

React consumes the batch service and shared contracts. Pure field checks use typed dictionaries and a captured India year. Display and export reuse field formatting. The draft counter duplicates line splitting and blank filtering, a small drift risk. Reference evidence lives separately from mappings. React and React DOM render the client, Lucide supplies icons, Tailwind and Vite build assets, and TypeScript, ESLint and Vitest support verification. No additional dependency is justified by the findings.

The production page requested only local HTML, JS, CSS and favicon. The bundle fetch matched Vite module preload logic. No application persistence, remote validation request, obvious secret or local user path surfaced in the inspected source and bundle. Ignore rules cover dependencies, build output, environment files and common caches. This was a limited inspection. The static build emitted 239.51 kB JS and 12.12 kB CSS before compression. Absolute asset paths suit a root host. A subpath host requires base configuration. Installed dependency and build checks passed. Clean checkout and fresh install remain unverified because there is no committed revision.

## Minimal correction plan

After approval, address A02 with precise issue tests and A01 with cancellable chunking and measured progress. Recheck the mixed batch, repeat submissions, editing and full export. Bundle A03 and A04 with diagnostic tests and adjust A05 with a contrast check. Refresh stale architecture notes. Rerun the four commands and verify clean installation and the chosen host path before release. Public access, genuine chat exports and the demonstration remain separate submission gates.
